import { useState } from "react";
import OrgTopBar from "../components/OrgTopBar.tsx";
import OrgCard from "../components/OrgCard.tsx";
import CreateOrgDialog from "../components/CreateOrgDialog.tsx";
import DotCheck from "../components/DotCheck";
import { useOrganizations } from "../hooks/useOrganizations.ts";
import { serif } from "../Brand.ts";

export default function OrganizationsPage() {
    const { organizations, loading, error, retry, create } = useOrganizations();
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-screen bg-white text-black">
            <OrgTopBar onCreate={() => setOpen(true)} />
            <main className="mx-auto max-w-5xl px-6 py-12">
                <h1 className={`${serif} text-4xl`}>Your organizations</h1>
                {loading ? (
                    <p role="status" className="mt-8 text-neutral-600">Loading…</p>
                ) : error ? (
                    <div role="alert" className="mt-8 text-neutral-600">
                        Couldn’t load your organizations.{" "}
                        <button type="button" onClick={retry} className="text-black underline">Try again</button>
                    </div>
                ) : organizations.length === 0 ? (
                    <div className="mt-8 text-center text-neutral-600">
                        <DotCheck className="mx-auto w-48 opacity-40" />
                        <p className="mt-4">No organizations yet. Create one to get started.</p>
                    </div>
                ) : (
                    <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {organizations.map((o) => <OrgCard key={o._id} organization={o} />)}
                    </ul>
                )}
            </main>
            {open && <CreateOrgDialog onClose={() => setOpen(false)} onCreate={create} />}
        </div>
    );
}