import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; name: string };

export default function TextField({ label, ...props }: Props) {
    return (
        <label className="block text-sm font-medium">
            {label}
            <input
                {...props}
                required
                className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3 py-2.5 font-normal outline-none focus:border-black focus:ring-1 focus:ring-black"
            />
        </label>
    );
}