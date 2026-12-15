/**
 * @file AdminLayout.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-22
 */

import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Button from "../../ui/Button/Button";
import Header from "../Header/Header";

import { useLogout } from "../../../features/auth/mutations/useLogout";
import { useCurrentUser } from "../../../features/auth/queries/useCurrentUser";

import type { UserRole } from "../../../features/auth/types/User";

import styles from "./AdminLayout.module.css";

type NavigationItem = {
    label: string;
    to: string;
    roles: UserRole[];
};

/**
 * Defines the management navigation items and the user roles
 * for which each item is visible.
 */
const navigationItems: NavigationItem[] = [
    {
        label: "Dashboard",
        to: "/admin",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Campings",
        to: "/admin/campings",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Campingplaatsen",
        to: "/admin/spots",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Reserveringen",
        to: "/admin/reservations",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Berichten",
        to: "/admin/messages",
        roles: ["ADMIN", "MANAGER"],
    },
    {
        label: "Nieuws",
        to: "/admin/news",
        roles: ["ADMIN"],
    },
    {
        label: "Veelgestelde vragen",
        to: "/admin/faqs",
        roles: ["ADMIN"],
    },
] as const;

/**
 * Provides the management layout with role-based navigation,
 * a responsive mobile menu, a logout option and a content
 * area for nested admin routes.
 */
export default function AdminLayout() {
    const navigate = useNavigate();

    const logoutMutation = useLogout();
    const { data: auth } = useCurrentUser();

    const user = auth?.user;

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    /**
     * Toggles the visibility of the mobile navigation menu.
     */
    function toggleMenu() {
        setIsMenuOpen((current) => !current);
    }

    /**
     * Closes the mobile navigation menu after selecting a route.
     */
    function closeMenu() {
        setIsMenuOpen(false);
    }

    /**
     * Logs out the current user and redirects to the login page
     * after a successful logout.
     */
    function handleLogout() {
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                navigate("/login", {
                    replace: true,
                });
            },
        });
    }

    /**
     * Determines the CSS classes for a navigation link.
     *
     * @param isActive - Whether the navigation link is active.
     * @returns A string containing the applicable CSS classes.
     */
    function getNavLinkClass({
        isActive,
    }: {
        isActive: boolean;
    }) {
        return [
            styles.navLink,
            isActive ? styles.activeNavLink : "",
        ]
            .filter(Boolean)
            .join(" ");
    }

    return (
        <>
            <Header />

            <div className={styles.layout}>
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarHeader}>
                        <div className={styles.brand}>
                            <h1 className={styles.brandTitle}>
                                Campify
                            </h1>

                            <p className={styles.brandText}>
                                Beheeromgeving
                            </p>
                        </div>

                        <button
                            type="button"
                            className={styles.menuToggle}
                            onClick={toggleMenu}
                            aria-expanded={isMenuOpen}
                            aria-controls="admin-navigation"
                            aria-label={
                                isMenuOpen
                                    ? "Menu sluiten"
                                    : "Menu openen"
                            }
                        >
                            {isMenuOpen
                                ? <X size={24} aria-hidden="true" />
                                : <Menu size={24} aria-hidden="true" />}
                        </button>
                    </div>

                    <div
                        id="admin-navigation"
                        className={[
                            styles.menuContent,
                            isMenuOpen ? styles.menuOpen : "",
                        ]
                            .filter(Boolean)
                            .join(" ")}
                    >
                        <nav
                            className={styles.navigation}
                            aria-label="Beheernavigatie"
                        >
                            {user &&
                                navigationItems
                                    .filter((item) =>
                                        item.roles.includes(user.role)
                                    )
                                    .map((item) => (
                                        <NavLink
                                            key={item.to}
                                            to={item.to}
                                            end={item.to === "/admin"}
                                            className={getNavLinkClass}
                                            onClick={closeMenu}
                                        >
                                            {item.label}
                                        </NavLink>
                                    ))}
                        </nav>

                        <div className={styles.footer}>
                            <Button
                                as="button"
                                type="button"
                                className={styles.logoutButton}
                                onClick={handleLogout}
                                disabled={logoutMutation.isPending}
                            >
                                {logoutMutation.isPending
                                    ? "Uitloggen..."
                                    : "Uitloggen"}
                            </Button>
                        </div>
                    </div>
                </aside>

                <main className={styles.content}>
                    <div className={styles.contentInner}>
                        <Outlet />
                    </div>
                </main>
            </div>
        </>
    );
}