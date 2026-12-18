import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
mongoose.connect(process.env.MONGODB_URL)
const userSchema = mongoose.Schema({
    "username": {
        type: String,
        required: true,
        unique: true
    },
    "password": {
        type: String,
        required: true
    },
    "organizations": {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "organization"
    },
    "assignedTask": {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "task"
    }
})

const organizationSchema = mongoose.Schema({
    "orgName": {
        type: String,
        required: true
    },
    "members": {
        type: [String]
    },
    "admin": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    "tasks": {
        type: [mongoose.Schema.Types.ObjectId],
        ref: "task"
    }
})



const taskSchema = mongoose.Schema({
    "organizationId": {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "organization"
    },
    "taskDescription": {
        type: String,
        required: true
    },
    "taskStatus": {
        type: String,
        default: "pending"
    },
    "assignee": {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    }
})




















export default {
    "User": mongoose.model("User", userSchema),
    "Organization": mongoose.model("Organization", organizationSchema),
    "Task": mongoose.model("Task", taskSchema)
}