/**
 * @file Modal.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { useEffect, useId, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

import styles from "./Modal.module.css";

type ModalProps = {
    isOpen: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
    canClose?: boolean;
};

/**
 * Displays a modal dialog.
 *
 * @param props - The modal configuration.
 * @param props.isOpen - Whether the modal is visible.
 * @param props.title - The heading of the modal.
 * @param props.onClose - Callback invoked when dismissal is requested.
 * @param props.children - The content displayed inside the modal.
 * @param props.canClose - Whether the user is allowed to dismiss the modal.
 */
export default function Modal({
    isOpen, title, onClose, children, canClose = true
}: ModalProps) {
    const titleId = useId();

    // Register keyboard handling only while the modal is open.
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        /**
         * Requests modal dismissal when Escape is pressed
         * and closing is permitted.
         *
         * @param event - The keyboard event.
         */
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape" && canClose) {
                onClose();
            }
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [isOpen, onClose, canClose]);

    // Prevent background scrolling while the modal is open.
    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        // Restore the previous scroll behavior during cleanup.
        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, [isOpen]);

    if (!isOpen) {
        return null;
    }

    /**
     * Requests modal dismissal when the overlay is clicked directly.
     *
     * @param event - The overlay mouse click event.
     */
    function handleOverlayClick(
        event: MouseEvent<HTMLDivElement>
    ) {
        // Ignore clicks from inside the dialog.
        if (canClose && event.target === event.currentTarget) {
            onClose();
        }
    }

    // Render outside the parent DOM hierarchy to avoid layout constraints.
    return createPortal(
        <div className={styles.overlay} onClick={handleOverlayClick}>
            <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby={titleId}>
                <header className={styles.header}>
                    <h2 id={titleId}>{title}</h2>
                    {canClose && (<button type="button" onClick={onClose} className={styles.closeButton} aria-label="Modal sluiten">
                        ×
                    </button>
                    )}
                </header>

                <div className={styles.content}>
                    {children}
                </div>
            </section>
        </div>,
        document.body
    );
}

