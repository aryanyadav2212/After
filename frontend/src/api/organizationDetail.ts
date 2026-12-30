
import api from "./client";
import type { Role, Workspace, TaskDraft } from "../types";

export async function getOrganization(
    orgId: string,
    role: Role
): Promise<Workspace> {
    const endpoint =
        role === "admin"
            ? `/admin/organizations/${orgId}`
            : `/user/organizations/${orgId}`;

    const res = await api.get(endpoint);

    return res.data.data as Workspace;
}

export async function addMember(
    orgId: string,
    userName: string
): Promise<void> {
    await api.post(
        `/admin/organizations/${orgId}/add-member`,
        { userName }
    );
}

export async function removeMember(
    orgId: string,
    memberId: string
): Promise<void> {
    await api.delete(
        `/admin/organizations/${orgId}/remove-member`,
        { data: { memberId } }
    );
}


export async function createTask(
    orgId: string,
    draft: TaskDraft
): Promise<void> {
    await api.post(`/admin/organizations/${orgId}/add-task`, {
        taskDescription: draft.description,
        deadline: draft.deadline
    });
}

export async function deleteTask(
    orgId: string,
    taskId: string
): Promise<void> {
    await api.delete(
        `/admin/organizations/${orgId}/delete-task`,
        {
            data: { taskId }
        }
    );
}

export async function leaveOrganization(orgId: string): Promise<void> {
    await api.delete(
        `/user/organizations/${orgId}/exit-organization`
    );
}
export async function takeTask(orgId: string, taskId: string): Promise<void> {
    await api.post(`/user/organizations/${orgId}/take-task`, {
        taskId
    });
}

export async function completeTask(orgId: string, taskId: string): Promise<void> {
    await api.post(`/user/organizations/${orgId}/complete-task`, {
        taskId
    });
}

