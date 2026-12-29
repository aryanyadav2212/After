import { Link } from "react-router-dom";
import type { AdminActions, MemberActions, Workspace } from "../types.ts";
import Logo from "../components/logo.tsx";
import AdminView from "./AdminView.tsx";
import MemberView from "./MemberView.tsx";
import { serif } from "../Brand.ts";

export type OrganizationPageProps = {
    workspace: Workspace | null;
    loading?: boolean;
    error?: string;
    adminActions: AdminActions;
    memberActions: MemberActions;
};

export default function OrganizationPage({ workspace, loading, error, adminActions, memberActions }: OrganizationPageProps) {
    return (
        <div className="min-h-screen bg-white text-black">
            <header className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
                <Logo />
                <Link to="/organizations" className="text-sm text-neutral-600 hover:text-black">All organizations</Link>
            </header>
            <main className="mx-auto max-w-5xl px-6 py-10">
                {loading ? (
                    <p role="status">Loading…</p>
                ) : error || !workspace ? (
                    <p role="alert">{error ?? "Organization not found."}</p>
                ) : (
                    <>
                        <h1 className={`${serif} mb-6 break-words text-4xl`}>{workspace.orgName}</h1>
                        {workspace.role === "admin" ? (
                            <AdminView key={workspace._id} workspace={workspace} actions={adminActions} />
                        ) : (
                            <MemberView key={workspace._id} workspace={workspace} actions={memberActions} />
                        )}
                    </>
                )}
            </main>
        </div>
    );
}