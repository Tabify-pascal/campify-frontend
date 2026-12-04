/**
 * @file PaymentCard.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-10-07
 */

import { useState } from "react";

import Button from "../../../../components/ui/Button/Button";
import PaymentModal from "../PaymentModal/PaymentModal";

type PaymentCardProps = {
    reservationId: string;
    paymentStatus: "UNPAID" | "PAID";
    totalPrice: number;
};

/**
 * Displays the payment status of a reservation and provides
 * access to the simulated payment process for unpaid reservations.
 *
 * Shared between the checkout page and the customer account area.
 *
 * @param props - The payment card configuration.
 * @param props.reservationId - The unique identifier of the reservation.
 * @param props.paymentStatus - The current payment status.
 * @param props.totalPrice - The total reservation price in euros.
 */
export default function PaymentCard({
    reservationId,
    paymentStatus,
    totalPrice
}: PaymentCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Only offer the payment action for unpaid reservations.
    if (paymentStatus === "PAID") {
        return (
            <div>
                <p>Betaald ✓</p>
            </div>
        );
    }

    return (
        <>
            <div>
                <p>Nog niet betaald</p>

                <Button
                    as="button"
                    type="button"
                    onClick={() => setIsOpen(true)}
                >
                    Betaal nu
                </Button>
            </div>

            <PaymentModal
                isOpen={isOpen}
                reservationId={reservationId}
                totalPrice={totalPrice}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
}