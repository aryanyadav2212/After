
import { useState, type FormEvent } from "react";
import type { Member, TaskDraft } from "../types.ts";
import { useAction } from "../hooks/useActions.ts";
import { primaryButton } from "./buttonStyles.ts";
import { field } from "./styles.ts";

type Props = {
    members: Member[];
    onCreate: (draft: TaskDraft) => Promise<void>;
};

export default function CreateTaskForm({ members, onCreate }: Props) {
    const [description, setDescription] = useState("");
    const [deadline, setDeadline] = useState("");
    const { pending, error, run } = useAction();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (!description.trim()) return;

        const ok = await run(() => onCreate({
            description: description.trim(),
            deadline: deadline || undefined,
        }));

        if (ok) {
            setDescription("");
            setDeadline("");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
            <textarea
                aria-label="Task description"
                placeholder="Describe the task"
                required
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`${field} w-full`}
            />

            <div className="flex flex-wrap gap-3">
                <input
                    type="date"
                    aria-label="Deadline"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className={field}
                />

                <button
                    type="submit"
                    disabled={pending}
                    className={`${primaryButton} disabled:opacity-40`}
                >
                    {pending ? "Creating…" : "Create task"}
                </button>
            </div>

            {error && <p role="alert" className="text-sm">{error}</p>}
        </form>
    );
}
