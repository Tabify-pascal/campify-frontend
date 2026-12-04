/**
 * @file reservationsApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { api } from "../../../api/client";

import type { ReservationFormData } from "../schemas/reservationSchema";
import type { CheckoutSummary } from "../types/CheckoutSummary";
import type { PaymentStatus } from "../types/PaymentStatus";
import type { Reservation } from "../types/Reservation";

/**
 * Represents the data required to create a reservation,
 * combining validated form data with the selected camping spot.
 */
export type CreateReservationInput = ReservationFormData & {
    spotId: string;
};

/**
 * Represents the API response returned after reservation creation.
 */
export type CreateReservationResponse = {
    success: boolean;
    message: string;
    reservation: Reservation;
};

/**
 * Submits a new reservation for the selected camping spot.
 *
 * @param data - The validated reservation data and camping spot identifier.
 * @returns A promise containing the reservation creation response.
 * @throws An error if the API request fails.
 */
export function createReservation(
    data: CreateReservationInput
) {
    return api<CreateReservationResponse>(
        "/reservations",
        {
            method: "POST",
            body: JSON.stringify(data),
        }
    );
}

/**
 * Updates the payment status of an existing reservation
 * as part of the simulated payment process.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @param paymentStatus - The requested payment status.
 * @returns A promise containing the updated reservation.
 * @throws An error if the API request fails.
 */
export function updatePaymentStatus(
    reservationId: string,
    paymentStatus: PaymentStatus,
) {
    return api<Reservation>(
        `/reservations/${reservationId}/payment`,
        {
            method: "PATCH",
            body: JSON.stringify({
                paymentStatus,
            }),
        }
    );
}

/**
 * Retrieves the reservation details and pricing information
 * required for the checkout page.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @returns A promise containing the checkout summary.
 * @throws An error if the API request fails.
 */
export function getCheckoutSummary(
    reservationId: string
) {
    return api<CheckoutSummary>(
        `/reservations/${reservationId}/checkout`
    );
}