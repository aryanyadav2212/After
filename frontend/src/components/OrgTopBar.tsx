import Logo from "./logo.tsx";
import { primaryButton } from "./buttonStyles";

export default function OrgTopBar({ onCreate }: { onCreate: () => void }) {
    return (
        <header className="border-b border-neutral-200">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <Logo />
                <button type="button" onClick={onCreate} className={`${primaryButton} rounded-full`}>
                    Create organization
                </button>
            </div>
        </header>
    );
}