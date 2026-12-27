import AuthLayout from "../components/AuthLayout";
import AuthForm from "../components/AuthForm";

export default function SignUpPage() {
    return (
        <AuthLayout title="Create your account" prompt="Already registered?" linkText="Sign in" linkTo="/sign-in">
            <AuthForm key="sign-up" mode="sign-up" />
        </AuthLayout>
    );
}