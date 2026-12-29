import { useState, type FormEvent } from "react";
import type { Member } from "../types.ts";
import { useAction } from "../hooks/useActions.ts";
import { primaryButton } from "./buttonStyles.ts";
import { field, textButton } from "./styles.ts";
import { serif } from "../Brand.ts";

type Props = {
    members: Member[];
    adminId: string;
    onAdd: (userName: string) => Promise<void>;
    onRemove: (memberId: string) => Promise<void>;
};

export default function MemberPanel({ members, adminId, onAdd, onRemove }: Props) {
    const [userName, setUserName] = useState("");
    const { pending, error, run } = useAction();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!userName.trim()) return;
        if (await run(() => onAdd(userName.trim()))) setUserName("");
    }

    return (
        <section>
            <h2 className={`${serif} text-3xl`}>Members</h2>
            <form onSubmit={handleSubmit} className="mt-4 flex flex-wrap gap-3">
                <input aria-label="Username" placeholder="Username" required value={userName} onChange={(e) => setUserName(e.target.value)} className={`${field} min-w-0 flex-1`} />
                <button type="submit" disabled={pending} className={`${primaryButton} disabled:opacity-40`}>Add member</button>
            </form>
            {error && <p role="alert" className="mt-2 text-sm">{error}</p>}
            {members.length === 0 && <p className="mt-4 text-sm text-neutral-600">No members yet.</p>}
            <ul className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
                {members.map((m) => (
                    <li key={m._id} className="flex items-center justify-between gap-4 py-3">
                        <span className="min-w-0 break-words font-medium">{m.username}</span>
                        {m._id === adminId ? (
                            <span className="text-sm text-neutral-600">Admin</span>
                        ) : (
                            <button type="button" disabled={pending} className={textButton} onClick={() => {
                                if (window.confirm(`Remove ${m.username}?`)) run(() => onRemove(m._id));
                            }}>Remove</button>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    );
}