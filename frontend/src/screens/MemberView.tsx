import type { MemberActions, Workspace } from "../types.ts";
import { useAction } from "../hooks/useActions.ts";
import TaskBoard from "../components/TaskBoard.tsx";

export default function MemberView({ workspace, actions }: { workspace: Workspace; actions: MemberActions }) {
    const { pending, error, run } = useAction();

    return (
        <>
            <button type="button" disabled={pending} className="rounded-lg border border-black px-4 py-2 text-sm hover:bg-neutral-100 disabled:opacity-40" onClick={() => {
                if (window.confirm(`Leave ${workspace.orgName}?`)) run(actions.leave);
            }}>
                {pending ? "Leaving…" : "Leave organization"}
            </button>
            {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
            <TaskBoard tasks={workspace.tasks} />
        </>
    );
}