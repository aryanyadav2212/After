import express from "express"
import jwt from "jsonwebtoken"
import authMiddleware from "../middleware/authMiddleware.js"
import models from "../models.js"
import dotenv from "dotenv";

dotenv.config();
const { User, Organization, Task } = models
const app = express()
app.use(express.json())

app.post("/signup", async (req, res) => {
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


app.post("/signin", async (req, res) => {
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
















app.listen(3000, () => {
    console.log("Server is running on port 3000")
})