/**
 * @file Navigation.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { NavLink } from "react-router-dom";

import styles from "./Navigation.module.css";

/**
 * Displays the website navigation and highlights
 * links that match the current route.
 */
export default function Navigation() {
    return (
        <nav className={styles.nav} aria-label="Hoofdnavigatie">
            <NavLink
                to="/"
                end
                className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Home
            </NavLink>

            <NavLink
                to="/plaatsen"
                className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Plaatsen
            </NavLink>

            <NavLink
                to="/campings"
                className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ""}`
                }
            >
                Campings
            </NavLink>
        </nav>
    );
}