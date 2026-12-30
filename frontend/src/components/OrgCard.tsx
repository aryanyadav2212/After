
import { Link } from "react-router-dom";
import type { Organization } from "../api/organizations.ts";
import { serif } from "../Brand.ts";

export default function OrgCard({ organization }: { organization: Organization }) {
    const isAdmin = organization.role === "admin";

    return (
        <li>
            <Link
                to={`/organizations/${organization._id}`}
                className="block border border-neutral-200 bg-neutral-100 p-6 transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
                <h2 className={`${serif} break-words text-2xl`}>
                    {organization.orgName}
                </h2>

                <span
                    className={`mt-4 inline-block rounded-full border border-black px-3 py-1 text-xs font-medium ${isAdmin ? "bg-black text-white" : "text-black"
                        }`}
                >
                    {isAdmin ? "Admin" : "Member"}
                </span>
            </Link>
        </li>
    );
}
