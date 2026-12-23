import express from "express";
import organizationRoutes from "./organizations.js";


const router = express.Router();

router.use("/organizations", organizationRoutes);

export default router;