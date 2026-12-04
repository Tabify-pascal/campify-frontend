/**
 * @file LoginPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-28
 */

import { useForm } from "react-hook-form";
import { Link, useLocation, useNavigate, Navigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";

import PageHeader from "../../../components/layout/PageHeader/PageHeader";
import Button from "../../../components/ui/Button/Button";
import FormField from "../../../components/ui/Forms/FormField/FormField";
import MessageCard from "../../../components/ui/MessageCard/MessageCard";
import { useCurrentUser } from "../queries/useCurrentUser";
import { canAccessAdmin } from "../utils/roles";
import LoadingState from "../../../components/ui/LoadingState/LoadingState";

import { useLogin } from "../mutations/useLogin";
import {
    loginSchema,
    type LoginFormData,
} from "../schemas/loginSchema";

import styles from "./LoginPage.module.css";

/**
 * Represents the original route stored when a visitor
 * is redirected to the login page.
 */
type LocationState = {
    from?: {
        pathname?: string;
    };
};

/**
 * Displays the login page.
 *
 * Redirects authenticated users to the originally requested
 * route or the appropriate role-based landing page.
 */
export default function LoginPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const loginMutation = useLogin();
    const { data, isLoading } = useCurrentUser();
    const registrationSuccess = location.state?.registrationSuccess === true;

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    /**
     * Submits the login credentials.
     *
     * @param data - The validated login credentials.
     */
    function onSubmit(data: LoginFormData) {
        loginMutation.mutate(data, {
            onSuccess: (response) => {
                const state =
                    location.state as LocationState | null;

                // Restore the originally requested route when login was required for access.
                if (state?.from?.pathname) {
                    navigate(state.from.pathname, {
                        replace: true,
                    });
                    return;
                }

                // Use a role-based landing page
                navigate(
                    canAccessAdmin(response.user.role)
                        ? "/admin"
                        : "/account/reservations",
                    {
                        replace: true,
                    },
                );
            },
        });
    }

    if (isLoading) {
        return <LoadingState message="Account controleren..." />;
    }

    // Redirect already authenticated users
    if (data?.user && !loginMutation.isPending && !loginMutation.isSuccess) {
        return (
            <Navigate
                to={
                    canAccessAdmin(data.user.role)
                        ? "/admin"
                        : "/account/reservations"
                }
                replace
            />
        );
    }

    return (
        <>
            <PageHeader
                title="Inloggen"
                description="Log in op je Campify-account."
            />

            <section className={styles.page}>
                {loginMutation.isError && (
                    <MessageCard
                        title="Inloggen mislukt"
                        message="Controleer je e-mailadres en wachtwoord."
                        linkTo="/register"
                        linkText="Nog geen account? Registreren"
                    />
                )}

                {registrationSuccess && (
                    <MessageCard
                        title="Account aangemaakt"
                        message="Je account is aangemaakt. Controleer je e-mail om je account te activeren. Daarna kun je inloggen."
                    />
                )}

                <form
                    className={styles.form}
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                >
                    <FormField
                        label="E-mailadres"
                        htmlFor="email"
                        error={errors.email?.message}
                    >
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            {...register("email")}
                        />
                    </FormField>

                    <FormField
                        label="Wachtwoord"
                        htmlFor="password"
                        error={errors.password?.message}
                    >
                        <input
                            id="password"
                            type="password"
                            autoComplete="current-password"
                            {...register("password")}
                        />
                    </FormField>

                    <Button
                        as="button"
                        type="submit"
                        disabled={loginMutation.isPending}
                    >
                        {loginMutation.isPending
                            ? "Inloggen..."
                            : "Inloggen"}
                    </Button>

                    <p className={styles.switchText}>
                        Nog geen account?{" "}
                        <Link to="/register">
                            Registreren
                        </Link>
                    </p>
                </form>
            </section>
        </>
    );
}