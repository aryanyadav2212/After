import { Link } from "react-router-dom";
import DotCheck from "./DotCheck.tsx";
import { primaryButton } from "./buttonStyles";
import { serif } from "../Brand.ts";

export default function Hero() {
    return (
        <section className="relative overflow-hidden px-6 pt-16 pb-40 text-center">
            <DotCheck className="absolute -left-16 bottom-0 w-80 opacity-60 lg:left-8" />
            <DotCheck className="absolute -right-20 top-10 hidden w-80 -scale-x-100 opacity-30 md:block" />
            <div className="relative mx-auto max-w-xl">
                <h1 className={`${serif} text-5xl leading-none tracking-tight sm:text-7xl`}>
                    Plan clearly,<br />finish together.
                </h1>
                <p className="mx-auto mt-6 max-w-sm text-neutral-600">
                    Keep your team’s tasks, owners and deadlines in one shared workspace.
                </p>
                <Link to="/sign-up" className={`${primaryButton} mt-8`}>Create account</Link>
            </div>
        </section>
    );
}