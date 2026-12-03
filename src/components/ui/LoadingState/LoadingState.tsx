/**
 * @file LoadingState.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-20
 */

import styles from "./LoadingState.module.css";

type Props = {
    message?: string;
};

/**
 * Displays a loading indicator with an accessible status message.
 *
 * @param props - The loading state configuration.
 * @param props.message - An optional loading message.
 */
export default function LoadingState({
    message = "Laden...",
}: Props) {
    return (
        <div
            className={styles.loading}
            role="status"
            aria-live="polite"
        >
            <span className={styles.spinner} aria-hidden="true" />
            <span>{message}</span>
        </div>
    );
}

