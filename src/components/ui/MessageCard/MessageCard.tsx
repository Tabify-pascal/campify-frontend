/**
 * @file MessageCard.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link } from "react-router-dom";
import styles from "./MessageCard.module.css";

type MessageCardProps = {
    title: string;
    message: string;
    linkTo?: string;
    linkText?: string;
};

/**
 * Displays message with an optional navigation link.
 *
 * @param props - The message card configuration.
 * @param props.title - The heading of the message.
 * @param props.message - The message displayed to the user.
 * @param props.linkTo - The optional navigation destination.
 * @param props.linkText - The optional navigation link label.
 */
export default function MessageCard({
    title,
    message,
    linkTo,
    linkText,
}: MessageCardProps) {
    return (
        <section className={styles.card}>
            <h1>{title}</h1>
            <p>{message}</p>

            {linkTo && linkText && (<Link to={linkTo} className={styles.link}>
                {linkText}
            </Link>
            )}
        </section>
    );
}