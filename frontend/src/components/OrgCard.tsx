import type { Organization } from "../api/organizations.ts";
import { serif } from "../Brand.ts";

export default function OrgCard({ organization }: { organization: Organization }) {
    const isAdmin = organization.role === "admin";

    return (
        <li className="border border-neutral-200 bg-neutral-100 p-6">
            <h2 className={`${serif} break-words text-2xl`}>{organization.orgName}</h2>
            <span
                className={`mt-4 inline-block rounded-full border border-black px-3 py-1 text-xs font-medium ${isAdmin ? "bg-black text-white" : "text-black"
                    }`}
            >
                {isAdmin ? "Admin" : "Member"}
            </span>
        </li>
    );
}