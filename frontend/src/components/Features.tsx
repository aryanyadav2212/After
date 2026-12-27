import { serif } from "../Brand";

const features = [
    { title: "Boards", text: "See what is waiting, in progress and done." },
    { title: "Owners", text: "Give every task one person who is responsible." },
    { title: "Deadlines", text: "Spot what is due soon before it slips." },
];

export default function Features() {
    return (
        <section id="features" className="mx-auto mb-16 max-w-5xl border border-neutral-200 bg-white p-8">
            <h2 className={`${serif} max-w-xs text-3xl`}>Work that keeps moving</h2>
            <div className="mt-8 grid gap-3 border-t border-neutral-200 pt-6 md:grid-cols-3">
                {features.map((f) => (
                    <div key={f.title} className="bg-neutral-100 p-5">
                        <h3 className="font-medium">{f.title}</h3>
                        <p className="mt-1 text-sm text-neutral-600">{f.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}