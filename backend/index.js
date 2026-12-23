import express from "express";
// import authRoutes from "./authentication/auth.js";
import admin from "./admin/index.js";
import connectDB from "./config/database.js";
import user from "./user/index.js"

const app = express();
await connectDB()
app.use(express.json());

// Register routes
// app.use("/auth", authRoutes);
app.use("/admin", admin);
app.use("/user", user)

app.listen(3000, () => {
    console.log("Server running on port 3000");
});