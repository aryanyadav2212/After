import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import models from "../models.js"
import adminMiddleware from "../middleware/adminMiddleware.js";
import mongoose from "mongoose";
const { User, Organization, Task } = models
const router = express.Router();

const ISO_DATETIME_TZ_REGEX =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.\d{1,9})?)?(Z|([+-])(\d{2}):(\d{2}))$/;

function parseDeadline(value) {
    if (value === undefined || value === null) {
        return { valid: true, date: null };
    }

    if (typeof value !== "string") {
        return {
            valid: false,
            message: "Deadline must be a valid ISO 8601 datetime string with an explicit timezone"
        };
    }

    const match = ISO_DATETIME_TZ_REGEX.exec(value);
    if (!match) {
        return {
            valid: false,
            message: "Deadline must be a valid ISO 8601 datetime string with an explicit timezone (e.g. 2026-12-31T23:59:59Z or 2026-12-31T23:59:59+05:30)"
        };
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const hour = Number(match[4]);
    const minute = Number(match[5]);
    const second = match[6] ? Number(match[6]) : 0;

    if (month < 1 || month > 12 || hour > 23 || minute > 59 || second > 59) {
        return { valid: false, message: "Deadline contains an invalid date or time" };
    }

    if (match[7] !== "Z") {
        const offsetHours = Number(match[9]);
        const offsetMinutes = Number(match[10]);
        if (offsetHours > 23 || offsetMinutes > 59) {
            return { valid: false, message: "Deadline contains an invalid timezone offset" };
        }
    }

    const check = new Date(Date.UTC(year, month - 1, day));
    if (
        check.getUTCFullYear() !== year ||
        check.getUTCMonth() !== month - 1 ||
        check.getUTCDate() !== day
    ) {
        return { valid: false, message: "Deadline contains an invalid calendar date" };
    }

    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
        return { valid: false, message: "Deadline is not a valid date" };
    }

    return { valid: true, date: parsed };
}

router.get("/", authMiddleware, async (req, res) => {
    try {
        const adminId = req.user.userId

        const allOrgs = await Organization.find({
            admin: adminId
        })


        res.status(200).send({
            success: true,
            data: allOrgs
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching all organizations" + " " + error.message
        })
    }
})



router.post("/create", authMiddleware, async (req, res) => {

    async function createOrganization(orgName, adminId) {
        const session = await mongoose.startSession();

        try {
            let newOrg;

            await session.withTransaction(async () => {

                // Verify authenticated user exists
                const user = await User.findById(adminId)
                    .session(session);

                if (!user) {
                    const err = new Error("User not found");
                    err.statusCode = 404;
                    throw err;
                }

                // Check whether organization name already exists
                const existingOrg = await Organization.findOne({ orgName })
                    .session(session);

                if (existingOrg) {
                    const err = new Error("Organization name is already taken");
                    err.statusCode = 409;
                    throw err;
                }

                // Create organization with creator as admin and member
                const createdOrgs = await Organization.create([{
                    orgName: orgName,
                    admin: user._id,
                    members: [user._id]
                }], { session });

                newOrg = createdOrgs[0];

                // Add organization ID to user's organizations array
                const updatedUser = await User.findByIdAndUpdate(
                    user._id,
                    {
                        $addToSet: {
                            organizations: newOrg._id
                        }
                    },
                    { session }
                );

                if (!updatedUser) {
                    const err = new Error("User not found");
                    err.statusCode = 404;
                    throw err;
                }
            });

            return newOrg;

        } finally {
            await session.endSession();
        }
    }

    try {
        const { orgName: rawOrgName } = req.body ?? {};
        const adminId = req.user?.userId;

        if (!mongoose.isValidObjectId(adminId)) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized"
            });
        }

        if (typeof rawOrgName !== "string" || !rawOrgName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Organization name is required"
            });
        }

        const orgName = rawOrgName.trim();
        const result = await createOrganization(orgName, adminId);

        return res.status(201).json({
            success: true,
            id: result._id,
            data: {
                _id: result._id,
                orgName: result.orgName,
                admin: result.admin,
                members: result.members,
                tasks: result.tasks
            },
            message: "Organization created successfully"
        });

    } catch (error) {
        console.error("Create organization error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Organization name is already taken"
            });
        }

        if (error.statusCode === 404 || error.statusCode === 409) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
})

router.get("/:organizationId", authMiddleware, adminMiddleware, async (req, res) => {
    const orgId = req.params.organizationId;

    try {
        const org = await Organization.findById(orgId)
            .populate({
                path: "tasks",
                select: "_id taskDescription taskStatus deadline assignedTo"
            })
            .populate({
                path: "members",
                select: "_id username"
            });

        if (!org) {
            return res.status(404).json({
                success: false,
                message: "Organization not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: {
                _id: org._id,
                orgName: org.orgName,
                role: "admin",
                tasks: org.tasks,
                members: org.members,
                adminId: org.admin.toString()
            }
        });

    } catch (error) {
        console.error("Fetch organization error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});


router.post("/:organizationId/add-member", authMiddleware, adminMiddleware, async (req, res) => {
    const userName = req.body.userName
    const orgId = req.params.organizationId;

    async function addMember(userName, orgId) {
        const session = await mongoose.startSession();

        try {
            let newOrg;
            let newUser;

            await session.withTransaction(async () => {

                // Fetch organization
                const org = await Organization.findById(orgId)
                    .session(session);

                if (!org) {
                    throw new Error("Organization not found");
                }

                // Fetch user
                const user = await User.findOne({ username: userName })
                    .session(session);

                if (!user) {
                    throw new Error("User not found");
                }


                // Update both documents
                org.members.push(user._id);
                user.organizations.push(org._id);

                // Save both within the transaction
                await org.save({ session });
                await user.save({ session });

                newOrg = org;
                newUser = {
                    _id: user._id,
                    username: user.username
                };
            });

            return { newOrg, newUser };

        } finally {
            await session.endSession();
        }
    }

    try {
        const result = await addMember(userName, orgId);

        return res.status(200).json({
            success: true,
            data: result,
            message: "Member added successfully"
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

router.delete("/:organizationId/remove-member", authMiddleware, adminMiddleware, async (req, res) => {
    const memberId = req.body.memberId;
    const orgId = req.params.organizationId;

    async function removeMember(memberId, orgId) {
        const session = await mongoose.startSession();

        try {
            let newOrg;
            let newUser;

            await session.withTransaction(async () => {

                // Fetch organization
                const org = await Organization.findById(orgId)
                    .session(session);

                if (!org) {
                    throw new Error("Organization not found");
                }

                // Fetch user
                const user = await User.findById(memberId)
                    .session(session);

                if (!user) {
                    throw new Error("User not found");
                }

                // Check if already a member
                if (!org.members.some(id => id.toString() === memberId)) {
                    throw new Error("Member does not exist in the organization");
                }

                // Update both documents
                org.members.pull(user._id);
                user.organizations.pull(org._id);

                // Save both within the transaction
                await org.save({ session });
                await user.save({ session });

                newOrg = org;
                newUser = {
                    _id: user._id,
                    username: user.username
                };
            });

            return { newOrg, newUser };

        } finally {
            await session.endSession();
        }
    }

    try {
        const result = await removeMember(memberId, orgId);

        return res.status(200).json({
            success: true,
            data: result,
            message: "Member removed successfully"
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


router.get("/:organizationId/tasks", authMiddleware, adminMiddleware, async (req, res) => {
    const orgId = req.params.organizationId;

    let org;
    try {
        org = await Organization.findById(orgId).populate({
            path: "tasks",
            select: "_id taskDescription taskStatus deadline assignedTo"
        })
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }

    return res.status(200).json({
        success: true,
        data: org.tasks
    })
})





router.post("/:organizationId/add-task", authMiddleware, adminMiddleware, async (req, res) => {

    const orgId = req.params.organizationId;

    async function addTask(taskDescription, orgId, deadline) {
        const session = await mongoose.startSession();

        try {
            let newTask;

            await session.withTransaction(async () => {

                // Fetch organization
                const org = await Organization.findById(orgId)
                    .session(session);

                if (!org) {
                    throw new Error("Organization not found");
                }

                // Create task
                const createdTasks = await Task.create([{
                    taskDescription: taskDescription,
                    organizationId: orgId,
                    deadline: deadline,
                }], { session });

                newTask = createdTasks[0];

                // Add task ID to organization
                org.tasks.push(newTask._id);

                await org.save({ session });

            });

            return newTask;

        } finally {
            await session.endSession();
        }
    }

    try {
        const { taskDescription, deadline: rawDeadline } = req.body ?? {};

        if (typeof taskDescription !== "string" || !taskDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task description is required"
            });
        }

        const parsedDeadline = parseDeadline(rawDeadline);
        if (!parsedDeadline.valid) {
            return res.status(400).json({
                success: false,
                message: parsedDeadline.message
            });
        }

        const result = await addTask(taskDescription, orgId, parsedDeadline.date);

        return res.status(201).json({
            success: true,
            data: result,
            message: "Task added successfully"
        });

    } catch (error) {
        console.error(error);

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
});





router.delete("/:organizationId/delete-task", authMiddleware, adminMiddleware, async (req, res) => {

    const taskId = req.body.taskId;
    const orgId = req.params.organizationId;

    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            // Fetch organization
            const org = await Organization.findById(orgId)
                .session(session);

            if (!org) {
                throw new Error("Organization not found");
            }

            // Check whether task belongs to this organization
            if (!org.tasks.some(id => id.toString() === taskId)) {
                throw new Error("Task not found in this organization");
            }

            // Delete actual task document
            const deletedTask = await Task.findOneAndDelete({
                _id: taskId,
                organizationId: orgId
            }).session(session);

            if (!deletedTask) {
                throw new Error("Task not found");
            }

            // Remove task ID from organization
            org.tasks.pull(taskId);

            await org.save({ session });

            // If task was assigned, remove it from user's assignedTask
            if (deletedTask.assignedTo) {
                await User.findByIdAndUpdate(
                    deletedTask.assignedTo,
                    { $pull: { assignedTask: deletedTask._id } },
                    { session }
                );
            }

        });

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(400).json({
            success: false,
            message: error.message
        });

    } finally {
        await session.endSession();
    }
});

















export default router;