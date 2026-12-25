import mongoose from "mongoose";




const userSchema = mongoose.Schema({
    "email": {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    "username": {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    "password": {
        type: String,
        required: true,
        select: false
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


const organizationSchema = new mongoose.Schema({
    orgName: {
        type: String,
        required: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    tasks: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    }]
});



const taskSchema = new mongoose.Schema({
    organizationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Organization",
        required: true
    },
    taskDescription: {
        type: String,
        required: true
    },
    taskStatus: {
        type: String,
        enum: ["pending", "in-progress", "completed"],
        default: "pending"
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    deadline: {
        type: Date,
        default: null
    }
});







export default {
    "User": mongoose.model("User", userSchema),
    "Organization": mongoose.model("Organization", organizationSchema),
    "Task": mongoose.model("Task", taskSchema)
}