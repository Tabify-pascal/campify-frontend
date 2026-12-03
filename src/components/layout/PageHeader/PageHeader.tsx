/**
 * @file PageHeader.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import styles from "./PageHeader.module.css";

type PageHeaderProps = {
    title: string;
    description: string;
};


/**
 * Displays a page heading with a description.
 *
 * @param title - The main heading of the page.
 * @param description - A short description of the page content.
 */
export default function PageHeader({
    title, 
    description,
}: PageHeaderProps) {
    return (
        <header className={styles.header}>
            <h1>{title}</h1>
            <p>{description}</p>
        </header>
    );
}