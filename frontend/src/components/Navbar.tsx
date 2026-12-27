import { Link } from "react-router-dom";
import Logo from "./logo";
import { primaryButton } from "./buttonStyles";

export default function Navbar() {
    return (
        <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <Logo />
            <nav className="flex items-center gap-5 text-sm">
                <a href="#features" className="hidden text-neutral-600 hover:text-black sm:block">Features</a>
                <Link to="/sign-in" className="text-neutral-600 hover:text-black">Sign in</Link>
                <Link to="/sign-up" className={`${primaryButton} rounded-full`}>Sign up</Link>
            </nav>
        </header>
    );
}