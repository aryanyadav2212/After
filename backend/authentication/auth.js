import express from "express"
import jwt from "jsonwebtoken"
import models from "../models.js"
import dotenv from "dotenv";
import bcrypt from "bcrypt";
const router = express.Router();
router.use(express.json())
dotenv.config();
const { User, Organization, Task } = models

router.post("/signup", async (req, res) => {
    try {
        const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
        const username = typeof req.body.username === "string" ? req.body.username.trim().toLowerCase() : "";
        const password = typeof req.body.password === "string" ? req.body.password : "";

        if (!email || !username || !password) {
            return res.status(400).json({ message: "Email, username, and password are required" });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ message: "Invalid email address" });
        }

        const emailExists = await User.findOne({ email });
        if (emailExists) {
            return res.status(409).json({ message: "Email already exists" });
        }

        const usernameExists = await User.findOne({ username });
        if (usernameExists) {
            return res.status(409).json({ message: "Username already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            email,
            username,
            password: hashedPassword
        });

        return res.status(201).json({
            id: user._id,
            email: user.email,
            username: user.username,
            message: "User created successfully"
        });
    } catch (error) {
        if (error.code === 11000) {
            if (error.keyPattern?.email) {
                return res.status(409).json({ message: "Email already exists" });
            }
            if (error.keyPattern?.username) {
                return res.status(409).json({ message: "Username already exists" });
            }
            return res.status(409).json({ message: "Email or username already exists" });
        }
        return res.status(500).json({ message: "Internal server error" });
    }
})


router.post("/signin", async (req, res) => {
    try {
        const email = typeof req.body.email === "string" ? req.body.email.trim().toLowerCase() : "";
        const password = typeof req.body.password === "string" ? req.body.password : "";

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const userExists = await User.findOne({ email }).select("+password");

        if (!userExists) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            userExists.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        if (!userExists) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { userId: userExists._id },
            process.env.JWT_SECRET,
        );

        return res.json({
            message: "Login successful",
            token,
            user: {
                _id: userExists._id,
                email: userExists.email,
                username: userExists.username
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" });
    }
})





export default router;






