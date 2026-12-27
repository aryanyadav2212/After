
import api from "./client.ts";

export const getOrganizations = async (signal: AbortSignal) => {
    const res = await api.get("/user/organizations", {
        signal
    });

    return res.data.organizations;
};

export const createOrganization = async (orgName: string) => {
    const res = await api.post("/admin/organizations/create", {
        orgName
    });

    return res.data;
};

export type Organization = {
    _id: string;
    orgName: string;
    role: "admin" | "member";
};
