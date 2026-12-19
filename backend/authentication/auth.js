import express from "express"
import jwt from "jsonwebtoken"
import models from "../models.js"
import dotenv from "dotenv";
const router = express.Router();
router.use(express.json())
dotenv.config();
const { User, Organization, Task } = models

router.post("/signup", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await User.findOne({ username: username })
    if (userExists) {
        return res.status(400).json({ message: "User already exists" })
    }
    else {
        const user = User.insertOne({
            username: username,
            password: password
        })
        res.status(201).json({
            id: user._id,
            message: "User created successfully"
        })
    }

})


router.post("/signin", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    const userExists = await User.findOne({
        username: username,
        password: password
    })

    if (!userExists) {
        return res.status(400).json({ message: "Invalid username or password" })
    }
    const token = jwt.sign(
        { userId: userExists._id },
        process.env.JWT_SECRET,
    );

    res.json({
        message: "Login successful",
        token
    });


})





export default router;






