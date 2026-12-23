import models from "../models.js"

const { User, Organization } = models



async function userMiddleware(req, res, next) {
    try {
        const userId = req.user.userId;
        const orgId = req.params.organizationId;

        // First, check whether organization exists
        const org = await Organization.findById(orgId);

        if (!org) {
            return res.status(404).json({
                success: false,
                message: "Organization not found"
            });
        }

        // check whether this user is member of that org
        if (!org.members.some(id => id.toString() === userId.toString())) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this organization"
            });
        }

        // Both conditions passed
        next();

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export default userMiddleware;