/**
 * @file FaqAccordion.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useState } from "react";
import type { FaqItem } from "../../types/FaqItem";

import styles from "./FaqAccordion.module.css";

type Props = {
    items: FaqItem[];
};

/**
 * Displays frequently asked questions in an interactive accordion.
 *
 * Initially expands the first item, if available, and allows
 * at most one answer to be expanded at a time.
 *
 * @param props - The accordion configuration.
 * @param props.items - The FAQ items to display.
 */
export default function FaqAccordion({ items }: Props) {
    const [openItemId, setOpenItemId] = useState<string | null>(items[0]?.id ?? null);

    /**
     * Toggles the selected FAQ item.
     *
     * @param itemId - The unique identifier of the selected FAQ item.
     */
    function toggleItem(itemId: string) {
        setOpenItemId((currentItemId) =>
            currentItemId === itemId ? null : itemId
        );
    }

    return (
        <div className={styles.accordion}>
            {items.map((item) => {
                const isOpen = openItemId === item.id;

                return (
                    <article key={item.id} className={styles.item}>
                        <button
                            type="button"
                            className={styles.question}
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isOpen}
                        >
                            <span>{item.question}</span>
                            <span className={styles.icon}>{isOpen ? "-" : "+"}</span>
                        </button>

                        {isOpen && (
                            <div className={styles.answer}>
                                <p>{item.answer}</p>
                            </div>
                        )}
                    </article>
                );
            })}
        </div>
    );
}