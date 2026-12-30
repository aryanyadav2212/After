import express from "express"
import models from "../models.js"
import authMiddleware from "../middleware/authMiddleware.js"
import userMiddleware from "../middleware/userMiddleware.js"
import mongoose from "mongoose"
import { success } from "zod"
const { User, Organization, Task } = models

const router = express.Router()
router.use(express.json())

router.get("/", authMiddleware, async (req, res) => {

    const userId = req.user?.userId;

    if (!mongoose.isValidObjectId(userId)) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        })
    }

    try {
        const user = await User.findById(userId).select("_id organizations")
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        const userOrgIds = Array.isArray(user.organizations) ? user.organizations : [];

        const orgs = await Organization.find({
            $or: [
                { admin: user._id },
                { members: user._id },
                { _id: { $in: userOrgIds } }
            ]
        }).select("_id orgName admin").lean()

        const organizations = orgs.map(org => ({
            _id: org._id,
            orgName: org.orgName,
            role: org.admin.toString() === user._id.toString() ? "admin" : "member"
        }))

        return res.status(200).json({
            success: true,
            organizations
        })

    } catch (error) {
        console.error("Fetch user organizations error:", error)
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        })
    }
})

router.get("/:organizationId", authMiddleware, userMiddleware, async (req, res) => {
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
                role: "member",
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

//----------------------------------------------------------------------------------------------------------------

router.post("/:organizationId/take-task", authMiddleware, userMiddleware, async (req, res) => {

    const taskId = req.body.taskId;
    const userId = req.user.userId;
    const orgId = req.params.organizationId;

    async function takeTask(taskId, userId, orgId) {
        const session = await mongoose.startSession();

        try {
            let updatedTask;
            let updatedUser;

            await session.withTransaction(async () => {

                // Fetch task belonging to this organization
                const task = await Task.findOne({
                    _id: taskId,
                    organizationId: orgId
                }).session(session);

                if (!task) {
                    throw new Error("Task not found in this organization");
                }

                // Check whether task is already assigned
                if (task.assignedTo) {
                    throw new Error("Task is already assigned");
                }

                // Update task
                updatedTask = await Task.findOneAndUpdate(
                    {
                        _id: taskId,
                        organizationId: orgId,
                        assignedTo: null
                    },
                    {
                        $set: {
                            assignedTo: userId,
                            taskStatus: "in-progress"
                        }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!updatedTask) {
                    throw new Error("Task could not be assigned");
                }

                // Update user
                updatedUser = await User.findByIdAndUpdate(
                    userId,
                    {
                        $addToSet: {
                            assignedTask: taskId
                        }
                    },
                    {
                        new: true,
                        session
                    }
                );

                if (!updatedUser) {
                    throw new Error("User not found");
                }

            });

            return {
                updatedTask,
                updatedUser: {
                    _id: updatedUser._id,
                    username: updatedUser.username
                }
            };

        } finally {
            await session.endSession();
        }
    }

    try {
        if (!mongoose.isValidObjectId(taskId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const result = await takeTask(taskId, userId, orgId);

        return res.status(200).json({
            success: true,
            data: result,
            message: "Task taken successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
});

//==========================================================================================


router.post("/:organizationId/complete-task", authMiddleware, userMiddleware, async (req, res) => {
    const { taskId } = req.body;
    const userId = req.user.userId;
    const orgId = req.params.organizationId;

    try {
        const task = await Task.findOne({
            _id: taskId,
            organizationId: orgId
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        if (task.taskStatus === "completed") {
            return res.status(400).json({
                success: false,
                message: "Task is already completed"
            });
        }

        if (task.assignedTo?.toString() !== userId.toString()) {
            return res.status(403).json({
                success: false,
                message: "Task is not assigned to you"
            });
        }

        if (task.taskStatus !== "in-progress") {
            return res.status(400).json({
                success: false,
                message: "Task is not in progress"
            });
        }

        const updatedTask = await Task.findOneAndUpdate(
            {
                _id: taskId,
                organizationId: orgId,
                assignedTo: userId,
                taskStatus: "in-progress"
            },
            {
                $set: { taskStatus: "completed" }
            },
            { new: true }
        );

        if (!updatedTask) {
            return res.status(409).json({
                success: false,
                message: "Task state changed. Please refresh."
            });
        }

        return res.status(200).json({
            success: true,
            data: updatedTask,
            message: "Task completed successfully"
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});


//==========================================================================================

router.delete("/:organizationId/exit-organization", authMiddleware, userMiddleware, async (req, res) => {

    const orgId = req.params.organizationId;
    const userId = req.user.userId;

    const session = await mongoose.startSession();

    try {
        await session.withTransaction(async () => {

            // Fetch user
            const user = await User.findById(userId).session(session);

            if (!user) {
                throw new Error("User not found");
            }

            // Fetch organization
            const org = await Organization.findById(orgId).session(session);

            if (!org) {
                throw new Error("Organization not found");
            }

            // Check membership
            const isMember = user.organizations.some(
                id => id.toString() === orgId
            );

            if (!isMember) {
                throw new Error("User is not a part of this organization");
            }

            // Prevent admin from leaving
            if (org.admin.toString() === userId) {
                throw new Error("Admin cannot exit. Transfer ownership first.");
            }

            // Remove organization from user
            user.organizations.pull(org._id);

            // Remove user from organization
            org.members.pull(user._id);

            // Save both documents
            await user.save({ session });
            await org.save({ session });

        });

        return res.status(200).json({
            success: true,
            message: "Exited organization successfully"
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