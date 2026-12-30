
import api from "./client.ts";
import type { AuthUser } from "../types.ts";

type SignInResponse = {
    message: string;
    token: string;
    user: AuthUser;
};

type SignUpResponse = {
    id: string;
    email: string;
    username: string;
    message: string;
};

export const signin = async (
    email: string,
    password: string
): Promise<SignInResponse> => {
    const response = await api.post<SignInResponse>("/auth/signin", {
        email,
        password,
    });

    return response.data;
};

export const signup = async (
    email: string,
    username: string,
    password: string
): Promise<SignUpResponse> => {
    const response = await api.post<SignUpResponse>("/auth/signup", {
        email,
        username,
        password,
    });

    return response.data;
};
