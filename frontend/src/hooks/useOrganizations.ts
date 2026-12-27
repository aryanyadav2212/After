import { useCallback, useEffect, useState } from "react";
import { createOrganization, getOrganizations, type Organization } from "../api/organizations.ts";

export function useOrganizations() {
    const [organizations, setOrganizations] = useState<Organization[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        setLoading(true);
        setError(false);
        getOrganizations(controller.signal)
            .then(setOrganizations)
            .catch(() => { if (!controller.signal.aborted) setError(true); })
            .finally(() => { if (!controller.signal.aborted) setLoading(false); });
        return () => controller.abort();
    }, [attempt]);

    const create = useCallback(async (orgName: string) => {
        await createOrganization(orgName);
        setAttempt((n) => n + 1);
    }, []);

    const retry = () => setAttempt((n) => n + 1);

    return { organizations, loading, error, retry, create };
}