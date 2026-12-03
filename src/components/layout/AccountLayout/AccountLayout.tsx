/**
 * @file AccountLayout.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-28
 */

import { Outlet, useNavigate } from "react-router-dom";

import Button from "../../ui/Button/Button";
import { useLogout } from "../../../features/auth/mutations/useLogout";

import styles from "./AccountLayout.module.css";

/**
 * Provides the customer account layout with a logout option
 * and a content area for nested account routes.
 */
export default function AccountLayout(){
    const navigate = useNavigate();
    const logoutMutation = useLogout();

    /**
     * Logs out the current user and redirects to the home page
     * after a successful logout.
     */
    function handleLogout() {
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                navigate("/", {
                    replace: true,
                });
            },
        });
    }

    return (
        <div className={styles.layout}>
            <aside className={styles.sidebar}>
                <h2 className={styles.title}>
                    Mijn account
                </h2>

                <div className={styles.footer}>
                    <Button
                        as="button"
                        type="button"
                        variant="secondary"
                        onClick={handleLogout}
                        disabled={logoutMutation.isPending}
                    >
                        {logoutMutation.isPending
                            ? "Uitloggen..."
                            : "Uitloggen"}
                    </Button>
                </div>
            </aside>

            <main className={styles.content}>
                <Outlet />
            </main>
        </div>
    )
}