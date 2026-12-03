/**
 * @file FormRow.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-20
 */

import type { ReactNode } from "react";

import styles from "./FormRow.module.css";

/**
 * Form fields within a shared row layout.
 *
 * @param props - The row configuration.
 * @param props.children - The form fields displayed within the row.
 */
export default function FormRow({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className={styles.row}>
            {children}
        </div>
    );
}