import type { AdminActions, Workspace } from "../types.ts";
import { useAction } from "../hooks/useActions.ts";
import MemberPanel from "../components/MemberPanel.tsx";
import CreateTaskForm from "../components/CreateTaskForm.tsx";
import TaskBoard from "../components/TaskBoard.tsx";
import { serif } from "../Brand.ts";

export default function AdminView({ workspace, actions }: { workspace: Workspace; actions: AdminActions }) {
    const { pending, error, run } = useAction();

    return (
        <>
            <section>
                <h2 className={`${serif} text-3xl`}>Tasks</h2>
                <CreateTaskForm members={workspace.members} onCreate={actions.createTask} />
                {error && <p role="alert" className="mt-3 text-sm">{error}</p>}
                <TaskBoard tasks={workspace.tasks} disabled={pending} onDelete={(task) => {
                    if (window.confirm("Delete this task?")) run(() => actions.deleteTask(task._id));
                }} />
            </section>
            <div className="mt-12">
                <MemberPanel members={workspace.members} adminId={workspace.adminId} onAdd={actions.addMember} onRemove={actions.removeMember} />
            </div>
        </>
    );
}