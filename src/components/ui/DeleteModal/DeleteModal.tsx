/**
 * @file DeleteModal.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import Modal from "../Modal/Modal";
import Button from "../Button/Button";
import styles from "./DeleteModal.module.css";

type DeleteModalProps = { 
    isOpen: boolean;
    title? : string;
    message: string;
    itemName?: string;
    confirmLabel?: string;
    isPending?: boolean;
    onClose: () => void;
    onConfirm: () => void;
};

/**
 * Displays a confirmation modal for deletion actions.
 *
 * @param props - The modal configuration and action callbacks.
 * @param props.isOpen - Whether the modal is visible.
 * @param props.title - The optional modal heading.
 * @param props.message - The deletion confirmation message.
 * @param props.itemName - The optional name of the item being deleted.
 * @param props.confirmLabel - The optional confirmation button label.
 * @param props.isPending - Whether a deletion request is in progress.
 * @param props.onClose - Callback invoked when the modal is closed.
 * @param props.onConfirm - Callback invoked when deletion is confirmed.
 */
export default function DeleteModal({
    isOpen,
    title = "Verwijderen",
    message,
    itemName,
    confirmLabel = "Verwijderen",
    isPending = false,
    onClose,
    onConfirm,
}: DeleteModalProps) {
    return (
        <Modal  
            isOpen={isOpen}
            title={title}
            onClose={onClose}
            canClose={!isPending}
        >
            <p>{message}</p>

            {itemName && <strong>{itemName}</strong>}

         {/* Prevent cancellation and repeated submissions during deletion. */}
            <div className={styles.actions}>
                <Button
                    type="button"
                    as="button"
                    variant="secondary"
                    onClick={onClose}
                    disabled={isPending}
                >
                    Annuleren
                </Button>

                <Button
                    type="button"
                    as="button"
                    variant="danger"
                    onClick={onConfirm}
                    disabled={isPending}
                >
                    {isPending ? "Verwijderen..." : confirmLabel}
                </Button>
            </div>
        </Modal>
    );
}