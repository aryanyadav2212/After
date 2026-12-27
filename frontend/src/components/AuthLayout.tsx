import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Logo from "./logo.tsx";
import DotCheck from "./DotCheck";
import { serif } from "../Brand.ts";

type Props = { title: string; prompt: string; linkText: string; linkTo: string; children: ReactNode };

export default function AuthLayout({ title, prompt, linkText, linkTo, children }: Props) {
    return (
        <main className="grid min-h-screen bg-white text-black md:grid-cols-2">
            <div className="flex flex-col p-6">
                <Logo />
                <div className="m-auto w-full max-w-sm py-10">
                    <h1 className={`${serif} mb-8 text-4xl`}>{title}</h1>
                    {children}
                    <p className="mt-4 text-sm text-neutral-600">
                        {prompt} <Link to={linkTo} className="font-medium text-black underline">{linkText}</Link>
                    </p>
                </div>
            </div>
            <aside className="hidden items-center justify-center border-l border-neutral-200 md:flex">
                <DotCheck className="w-3/4 max-w-md" />
            </aside>
        </main>
    );
}