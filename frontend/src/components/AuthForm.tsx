import { useState, type FormEvent } from "react";
import TextField from "./TextField.tsx";
import { primaryButton } from "./buttonStyles";
import { signin, signup } from "../api/auth";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
    const isSignUp = mode === "sign-up";
    const navigate = useNavigate();
    const { setUser } = useAuth();

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const email = String(formData.get("email"));
        const password = String(formData.get("password"));

        setLoading(true);
        setMessage("");

        try {
            if (isSignUp) {
                const username = String(formData.get("name"));

                await signup(email, username, password);

                setMessage("Account created successfully. Please sign in.");
            } else {
                const data = await signin(email, password);
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                setUser(data.user);

                navigate("/organizations");
            }
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log("Status:", error.response?.status);
                console.log("Backend response:", error.response?.data);
                console.log("Request error:", error.message);

                setMessage(
                    error.response?.data?.message ||
                    error.response?.data?.error ||
                    error.message
                );
            } else {
                console.error(error);
                setMessage("Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    } // handleSubmit ends here

    // Component JSX starts here
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
                <TextField label="Name" name="name" autoComplete="name" />
            )}

            <TextField
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
            />

            <TextField
                label="Password"
                name="password"
                type="password"
                minLength={isSignUp ? 8 : undefined}
                autoComplete={isSignUp ? "new-password" : "current-password"}
            />

            <button
                type="submit"
                disabled={loading}
                className={`${primaryButton} w-full`}
            >
                {loading
                    ? "Please wait..."
                    : isSignUp
                        ? "Create account"
                        : "Sign in"}
            </button>

            <p role="status" className="text-sm text-neutral-600">
                {message}
            </p>
        </form>
    );
}