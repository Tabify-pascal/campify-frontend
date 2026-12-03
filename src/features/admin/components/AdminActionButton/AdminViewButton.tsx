/**
 * @file AdminViewButton.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-18
 */

import { Link } from "react-router-dom";
import { Eye } from "lucide-react";

import styles from "./AdminActionButton.module.css";

type Props = {
    to: string;
    label?: string;
};

/**
 * Displays a navigation link for viewing item details
 * within the management area.
 *
 * @param props - The view button configuration.
 * @param props.to - The destination of the detail page.
 * @param props.label - The accessible label and tooltip text.
 */
export default function AdminViewButton({
    to, 
    label = "Bekijken",
}: Props) {
    return (
        <Link
            to={to}
            className={`${styles.button} ${styles.view}`}
            aria-label={label}
            title={label}
        >
            <Eye size={18} />
        </Link>
    );
}