/**
 * @file AdminStatusBadge.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-18
 */

import styles from "./AdminStatusBadge.module.css";

/**
 * Defines the supported message and reservation statuses
 * within the management area.
 */
type Status = 
    | "NEW"
    | "READ"
    | "CLOSED"
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    |  "COMPLETED"
    
type Props = { status: Status;};

/**
 * Maps internal status values to Dutch display labels.
 */
const statusLabels: Record<Status, string> = {
    NEW: "Nieuw",
    READ: "Gelezen",
    CLOSED: "Gesloten",
    PENDING: "In behandeling",
    CONFIRMED: "Bevestigd",
    CANCELLED: "Geannuleerd",
    COMPLETED: "Afgerond"
};

/**
 * Displays a status badge with a localized label
 * and status-specific styling.
 *
 * @param props - The status badge configuration.
 * @param props.status - The status to display.
 */
export default function AdminStatusBadge({status}: Props) {
    const statusClass = styles[status.toLowerCase() as Lowercase<Status>];

    return (
        <span className={`${styles.status} ${statusClass}`}>
            {statusLabels[status]}
        </span>
    );
}