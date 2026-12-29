import type { Task, TaskStatus } from "../types.ts";
import { serif } from "../Brand.ts";
import { textButton } from "./styles.ts";

const columns: [TaskStatus, string][] = [["pending", "Pending"], ["in-progress", "In-Progress"], ["completed", "Completed"]];
const date = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

type Props = { tasks: Task[]; disabled?: boolean; onDelete?: (task: Task) => void };

export default function TaskBoard({ tasks, disabled, onDelete }: Props) {
    return (
        <div className="mt-4 grid items-start gap-4 md:grid-cols-3">
            {columns.map(([status, title]) => {
                const items = tasks.filter((t) => t.taskStatus === status);
                return (
                    <section key={status} className="bg-neutral-100 p-4">
                        <h3 className={`${serif} flex justify-between text-2xl`}>
                            {title} <span className="text-neutral-600">{items.length}</span>
                        </h3>
                        {items.length === 0 && <p className="mt-4 text-sm text-neutral-600">No tasks here.</p>}
                        <ul className="mt-4 space-y-3">
                            {items.map((task) => (
                                <li key={task._id} className="border border-neutral-200 bg-white p-4">
                                    <p className="whitespace-pre-wrap break-words text-sm">{task.taskDescription}</p>
                                    <p className="mt-3 text-xs text-neutral-600">
                                        {task.assignedTo ? "Assigned" : "Unassigned"}
                                        {task.deadline && ` · Due ${date.format(new Date(task.deadline))}`}
                                    </p>
                                    {onDelete && (
                                        <button type="button" disabled={disabled} onClick={() => onDelete(task)} className={`${textButton} mt-3`}>Delete</button>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}