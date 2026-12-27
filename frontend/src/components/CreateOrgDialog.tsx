import { useEffect, useRef, useState, type FormEvent } from "react";
import TextField from "./TextField";
import { primaryButton } from "./buttonStyles";
import { serif } from "../Brand.ts";

type Props = { onClose: () => void; onCreate: (name: string) => Promise<void> };

export default function CreateOrgDialog({ onClose, onCreate }: Props) {
    const ref = useRef<HTMLDialogElement>(null);
    const [name, setName] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!ref.current?.open) ref.current?.showModal();
    }, []);

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (!name.trim()) return setError("Enter a name.");
        setSaving(true);
        setError("");
        try {
            await onCreate(name.trim());
            onClose();
        } catch {
            setError("Couldn’t create the organization. Try again.");
            setSaving(false);
        }
    }

    return (
        <dialog ref={ref} onClose={onClose} className="m-auto w-[calc(100%-2rem)] max-w-sm border border-neutral-200 bg-white p-6 text-black backdrop:bg-black/40">
            <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className={`${serif} text-3xl`}>New organization</h2>
                <TextField label="Organization name" name="organization" value={name} onChange={(e) => setName(e.target.value)} />
                <p role="alert" className="text-sm text-neutral-600">{error}</p>
                <div className="flex justify-end gap-4">
                    <button type="button" onClick={onClose} className="text-sm text-neutral-600 hover:text-black">Cancel</button>
                    <button type="submit" disabled={saving} className={`${primaryButton} disabled:opacity-40`}>
                        {saving ? "Creating…" : "Create"}
                    </button>
                </div>
            </form>
        </dialog>
    );
}