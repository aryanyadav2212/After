
import { createContext, useState, type ReactNode } from "react";
import type { AuthUser } from "../types";

type AuthContextType = {
    user: AuthUser | null;
    setUser: (user: AuthUser | null) => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(() => {
        const storedUser = localStorage.getItem("user");

        if (!storedUser) return null;

        try {
            return JSON.parse(storedUser) as AuthUser;
        } catch {
            localStorage.removeItem("user");
            return null;
        }
    });

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    );
}
