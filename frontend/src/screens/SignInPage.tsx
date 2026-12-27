import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";

export default function SignInPage() {
    return (
        <AuthLayout title="Welcome back" prompt="New here?" linkText="Create account" linkTo="/sign-up">
            <AuthForm key="sign-in" mode="sign-in" />
        </AuthLayout>
    );
}