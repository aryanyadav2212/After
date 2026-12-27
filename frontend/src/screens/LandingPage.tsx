import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";

export default function LandingPage() {
    return (
        <main className="min-h-screen bg-white px-0 text-black">
            <Navbar />
            <Hero />
            <div className="px-4"><Features /></div>
        </main>
    );
}