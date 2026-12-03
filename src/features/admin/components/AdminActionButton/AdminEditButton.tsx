/**
 * @file AdminEditButton.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-18
 */

import { Link } from "react-router-dom";
import { Pencil } from "lucide-react";

import styles from "./AdminActionButton.module.css";

type Props = {
    to: string;
    label?: string; 
};

/**
 * Displays a delete action button for the management area.
 *
 * @param props - The delete button configuration.
 * @param props.onClick - Callback invoked when the button is clicked.
 * @param props.disabled - Whether the button is disabled.
 * @param props.label - The accessible label and tooltip text.
 */
export default function AdminEditButton({
    to,
    label = "Bewerken",
}: Props) {
    return (
        <Link
            to={to}
            className={`${styles.button} ${styles.edit}`}
            aria-label={label}
            title={label}
        >
            <Pencil size={18}/>
        </Link>
    );
}

