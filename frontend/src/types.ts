export type Role = "admin" | "member";
export type TaskStatus = "pending" | "in-progress" | "completed";

export type Task = {
    _id: string;
    taskDescription: string;
    taskStatus: TaskStatus;
    deadline?: string;
    assignedTo?: string | null;
};

export type Member = { _id: string; username: string; };

export type Workspace = {
    _id: string;
    orgName: string;
    role: Role; // the signed-in user's role in THIS organization
    adminId: string
    tasks: Task[];
    members: Member[];
};

export type TaskDraft = { description: string; deadline?: string; assignedTo?: string };

// Each action should reject with an Error if it fails; its message is shown to the user.
export type MemberActions = {
    leave: () => Promise<void>;
    takeTask: (taskId: string) => Promise<void>;
    completeTask: (taskId: string) => Promise<void>;
};

export type AdminActions = {
    addMember: (userName: string) => Promise<void>
    removeMember: (memberId: string) => Promise<void>;
    createTask: (draft: TaskDraft) => Promise<void>;
    deleteTask: (taskId: string) => Promise<void>;
};

export type AuthUser = {
    _id: string;
    email: string;
    username: string;
};