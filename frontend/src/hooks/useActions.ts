import { useRef, useState } from "react";

// Blocks duplicate submissions and collects the error message.
export function useAction() {
    const busy = useRef(false);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState("");

    async function run(action: () => Promise<void>) {
        if (busy.current) return false;
        busy.current = true;
        setPending(true);
        setError("");
        try {
            await action();
            return true;
        } catch (e) {
            setError(e instanceof Error ? e.message : "Something went wrong.");
            return false;
        } finally {
            busy.current = false;
            setPending(false);
        }
    }

    return { pending, error, run };
}