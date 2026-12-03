/**
 * @file AdminDangerSection.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-19
 */

import styles from "./AdminDangerSection.module.css";

type Props = {
    title: string;
    description?: string;
    buttonLabel: string;
    onClick: () => void;
    disabled?: boolean;
};

/**
 * Displays a visually distinct section for deleting an item.
 *
 * @param props - The danger section configuration.
 * @param props.title - The section heading.
 * @param props.description - An optional explanation of the action.
 * @param props.buttonLabel - The label of the action button.
 * @param props.onClick - Callback invoked when clicked.
 * @param props.disabled - Whether the action button is disabled.
 */
export default function AdminDangerSection({
    title,
    description,
    buttonLabel,
    onClick,
    disabled = false,
}: Props) {
    return (
        <section className={styles.card}>
            <h2 className={styles.title}>
                {title}
            </h2>

            {description && (
                <p className={styles.description}>
                    {description}
                </p>
            )}

            <button
                type="button"
                className={styles.button}
                onClick={onClick}
                disabled={disabled}
            >
                {buttonLabel}
            </button>
        </section>
    );
}