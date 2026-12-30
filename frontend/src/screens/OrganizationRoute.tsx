
import { useParams, useNavigate } from "react-router-dom";
import useOrganizationDetail from "../hooks/useOrganizationDetail";
import OrganizationPage from "./OrganizationPage";

import {
    addMember,
    removeMember,
    createTask,
    deleteTask,
    leaveOrganization,
    takeTask,
    completeTask
} from "../api/organizationDetail";

import type { TaskDraft } from "../types";

function OrganizationContent({ orgId }: { orgId: string }) {
    const navigate = useNavigate();

    const {
        workspace,
        loading,
        error,
        refresh
    } = useOrganizationDetail(orgId);

    return (
        <OrganizationPage
            workspace={workspace}
            loading={loading}
            error={error}

            adminActions={{
                addMember: async (userName) => {
                    await addMember(orgId, userName);
                    refresh();
                },

                removeMember: async (memberId) => {
                    await removeMember(orgId, memberId);
                    refresh();
                },

                createTask: async (draft: TaskDraft) => {
                    await createTask(orgId, draft);
                    refresh();
                },

                deleteTask: async (taskId) => {
                    await deleteTask(orgId, taskId);
                    refresh();
                }
            }}

            memberActions={{
                leave: async () => {
                    await leaveOrganization(orgId);
                    navigate("/organizations");
                },

                takeTask: async (taskId) => {
                    await takeTask(orgId, taskId);
                    refresh();
                },

                completeTask: async (taskId) => {
                    await completeTask(orgId, taskId);
                    refresh();
                }
            }}
        />
    );
}

export default function OrganizationRoute() {
    const { orgId } = useParams();

    if (!orgId) {
        return <div>No organization id found</div>;
    }

    return <OrganizationContent orgId={orgId} />;
}
