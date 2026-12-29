
import { useEffect, useState } from "react";
import api from "../api/client";
import { getOrganization } from "../api/organizationDetail";
import type { Role, Workspace } from "../types";

type OrganizationSummary = {
    _id: string;
    role: Role;
};

export default function useOrganizationDetail(orgId: string) {
    const [loading, setLoading] = useState(true);
    const [organization, setOrganization] = useState<Workspace | null>(null);
    const [error, setError] = useState<string | undefined>();
    const [refreshKey, setRefreshKey] = useState(0);

    function refresh() {
        setRefreshKey((previous) => previous + 1);
    }


    useEffect(() => {
        let cancelled = false;

        async function fetchOrganization() {
            setLoading(true);
            setError(undefined);
            setOrganization(null);

            try {
                // Step 1: Find the user's role in this organization.
                const response = await api.get("/user/organizations/");

                const organizations: OrganizationSummary[] =
                    response.data.organizations;

                const selectedOrganization = organizations.find(
                    (org) => org._id === orgId
                );

                if (!selectedOrganization) {
                    throw new Error("Organization not found.");
                }

                // Step 2: Fetch detailed organization data.
                const workspace = await getOrganization(
                    orgId,
                    selectedOrganization.role
                );

                if (!cancelled) {
                    setOrganization(workspace);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Failed to fetch organization."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchOrganization();

        return () => {
            cancelled = true;
        };
    }, [orgId, refreshKey]);

    return {
        workspace: organization,
        loading,
        error,
        refresh
    };
}