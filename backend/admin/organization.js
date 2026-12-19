import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import models from "../models.js"
import adminMiddleware from "../middleware/adminMiddleware.js";

const { User, Organization, Task } = models
const router = express.Router();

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
    const orgName = req.body.orgName
    const admin = req.user.userId

    const existingOrg = await Organization.findOne({ orgName })
    if (existingOrg) {
        return res.status(400).json({
            success: false,
            message: "this organization name is not available , please try with another name..."
        })
    }
    const newOrg = await Organization.create({
        orgName: orgName,
        admin: admin
    })
    res.status(200).json({
        id: newOrg._id,
        message: "organization created successfully"
    })

}
)


router.get("/:organizationId", authMiddleware, adminMiddleware, async (req, res) => {
    const orgId = req.params.organizationId

    try {
        const org = await Organization.findById(orgId)
        res.status(200).json({
            success: true,
            data: org
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }
})


router.post("/:organizationId/add-member", authMiddleware, adminMiddleware, async (req, res) => {
    const memberId = req.body.memberId
    const orgId = req.params.organizationId
    let org;
    try {
        org = await Organization.findById(orgId)
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }

    if (org.members.includes(memberId)) {
        return res.status(400).json({
            success: false,
            message: "Member already exists in the organization"
        })
    }

    org.members.push(memberId)
    await org.save()
    res.status(200).json({
        success: true,
        message: "Member added successfully"
    })
})




router.delete("/:organizationId/remove-member", authMiddleware, adminMiddleware, async (req, res) => {
    const memberId = req.body.memberId
    const orgId = req.params.organizationId
    let org;
    try {
        org = await Organization.findById(orgId)
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }

    if (!org.members.some(id => id.toString() === memberId)) {
        return res.status(400).json({
            success: false,
            message: "Member does not exist in the organization"
        });
    }

    org.members.pull(memberId)
    await org.save()
    res.status(200).json({
        success: true,
        message: "Member removed successfully"
    })
})


router.get("/:organizationId/tasks", authMiddleware, adminMiddleware, async (req, res) => {
    const orgId = req.params.organizationId;

    let org;
    try {
        org = await Organization.findById(orgId)
    }
    catch (error) {
        res.status(500).json({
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
    const taskDescription = req.body.taskDescription
    const orgId = req.params.organizationId

    let org;
    try {
        org = await Organization.findById(orgId)
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }

    const newTask = await Task.create({
        taskDescription: taskDescription,
        organization: orgId,
    })

    org.tasks.push(newTask._id)
    await org.save()
    res.status(200).json({
        success: true,
        message: "Task added successfully"
    })
})


router.delete("/:organizationId/delete-task", authMiddleware, adminMiddleware, async (req, res) => {
    const taskId = req.body.taskId
    const orgId = req.params.organizationId

    let org;
    try {
        org = await Organization.findById(orgId)
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "Error fetching organization" + " " + error.message
        })
    }

    org.tasks.pull(taskId)
    await org.save()
    res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    })
})
























export default router;