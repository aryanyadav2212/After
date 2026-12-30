import type { MemberActions, Workspace } from "../types.ts";
import { useAction } from "../hooks/useActions.ts";
import TaskBoard from "../components/TaskBoard.tsx";
import { useAuth } from "../hooks/useAuth";

type Props = {
    workspace: Workspace;
    actions: MemberActions;
};

export default function MemberView({ workspace, actions }: Props) {
    const { pending, error, run } = useAction();
    const { user } = useAuth();
    const currentUserId = user?._id ?? "";

    return (
        <>
            <button
                type="button"
                disabled={pending}
                className="rounded-lg border border-black px-4 py-2 text-sm hover:bg-neutral-100 disabled:opacity-40"
                onClick={() => {
                    if (window.confirm(`Leave ${workspace.orgName}?`)) {
                        run(actions.leave);
                    }
                }}
            >
                {pending ? "Processing…" : "Leave organization"}
            </button>

            {error && (
                <p role="alert" className="mt-3 text-sm">
                    {error}
                </p>
            )}

            <TaskBoard
                tasks={workspace.tasks}
                currentUserId={currentUserId}
                disabled={pending}
                onTakeTask={(taskId) => run(() => actions.takeTask(taskId))}
                onCompleteTask={(taskId) => run(() => actions.completeTask(taskId))}
            />
        </>
    );
}