import express from "express";
import organizationRoutes from "./organization.js";
// import memberRoutes from "./member.routes.js";
// import taskRoutes from "./task.routes.js";

const router = express.Router();

router.use("/organizations", organizationRoutes);
// router.use("/organizations/:organizationId/members", memberRoutes);
// router.use("/organizations/:organizationId/tasks", taskRoutes);

export default router;