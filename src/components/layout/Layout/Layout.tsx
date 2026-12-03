/**
 * @file Layout.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Outlet } from "react-router-dom";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";

import styles from "./Layout.module.css";

/**
 * Provides the main website layout with a shared header,
 * footer and content area for nested routes.
 */
export default function Layout() {
    return (
        <div className={styles.app}>
            <Header />

            <main className={styles.main}>
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}