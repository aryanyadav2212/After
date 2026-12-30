
import type { Task, TaskStatus } from "../types.ts";
import { serif } from "../Brand.ts";
import { textButton } from "./styles.ts";

const columns: [TaskStatus, string][] = [
    ["pending", "Pending"],
    ["in-progress", "In-Progress"],
    ["completed", "Completed"]
];

const date = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
});

type Props = {
    tasks: Task[];
    disabled?: boolean;
    onDelete?: (task: Task) => void;
    currentUserId?: string;
    onTakeTask?: (taskId: string) => void;
    onCompleteTask?: (taskId: string) => void;
};

export default function TaskBoard({
    tasks,
    disabled,
    onDelete,
    currentUserId,
    onTakeTask,
    onCompleteTask
}: Props) {
    return (
        <div className="mt-4 grid items-start gap-4 md:grid-cols-3">
            {columns.map(([status, title]) => {
                const items = tasks.filter(
                    task => task.taskStatus === status
                );

                return (
                    <section key={status} className="bg-neutral-100 p-4">
                        <h3 className={`${serif} flex justify-between text-2xl`}>
                            {title}
                            <span className="text-neutral-600">
                                {items.length}
                            </span>
                        </h3>

                        {items.length === 0 && (
                            <p className="mt-4 text-sm text-neutral-600">
                                No tasks here.
                            </p>
                        )}

                        <ul className="mt-4 space-y-3">
                            {items.map(task => {
                                const isUnassigned =
                                    !task.assignedTo;

                                const isAssignedToCurrentUser =
                                    Boolean(currentUserId) &&
                                    task.assignedTo === currentUserId;

                                const canTake =
                                    task.taskStatus === "pending" &&
                                    isUnassigned &&
                                    Boolean(onTakeTask);

                                const canComplete =
                                    task.taskStatus === "in-progress" &&
                                    isAssignedToCurrentUser &&
                                    Boolean(onCompleteTask);

                                return (
                                    <li
                                        key={task._id}
                                        className="border border-neutral-200 bg-white p-4"
                                    >
                                        <p className="whitespace-pre-wrap break-words text-sm">
                                            {task.taskDescription}
                                        </p>

                                        <p className="mt-3 text-xs text-neutral-600">
                                            {isUnassigned
                                                ? "Unassigned"
                                                : isAssignedToCurrentUser
                                                    ? "Assigned to you"
                                                    : "Assigned"}
                                            {task.deadline &&
                                                ` · Due ${date.format(new Date(task.deadline))}`}
                                        </p>

                                        {onDelete && (
                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => onDelete(task)}
                                                className={`${textButton} mt-3`}
                                            >
                                                Delete
                                            </button>
                                        )}

                                        {canTake && (
                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => onTakeTask?.(task._id)}
                                                className={`${textButton} mt-3`}
                                            >
                                                Take Task
                                            </button>
                                        )}

                                        {canComplete && (
                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => onCompleteTask?.(task._id)}
                                                className={`${textButton} mt-3`}
                                            >
                                                Complete Task
                                            </button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}
