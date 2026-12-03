/**
 * @file AdminDeleteButton.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-18
 */

import { Trash2 } from "lucide-react";

import styles from "./AdminActionButton.module.css";

type Props = {
    onClick: () => void;
    disabled?: boolean;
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
export default function AdminDeleteButton({
    onClick,
    disabled = false,
    label = "Verwijderen",
}: Props){
    return (
        <button
            type="button"
            className={`${styles.button} ${styles.delete}`}
            onClick={onClick}
            disabled={disabled}
            aria-label={label}
            title={label}
        >
            <Trash2 size={18} />
        </button>
    );
}

