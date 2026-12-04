/**
 * @file adminReservationApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { adminApi } from "../../../../api/adminClient";
import type { AdminReservation } from "../types/AdminReservation";
import type { ReservationStatus } from "../../../reservations/types/ReservationStatus";

/**
 * Retrieves the reservation list for the management area.
 *
 * @returns A promise containing the list of reservations.
 * @throws An error if the API request fails.
 */
export function getAdminReservations(){
    return adminApi<AdminReservation[]>(`/admin/reservations`);
}

/**
 * Retrieves the management details of a specific reservation.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @returns A promise containing the reservation details.
 * @throws An error if the API request fails.
 */
export function getAdminReservationById(reservationId: string){
    return adminApi<AdminReservation>(`/admin/reservations/${reservationId}`);
}

/**
 * Updates the status of an existing reservation.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @param status - The new reservation status.
 * @returns A promise containing the updated reservation.
 * @throws An error if the API request fails.
 */
export function updateAdminReservationStatus(
    reservationId: string, 
    status: ReservationStatus
) {
    return adminApi<AdminReservation>(
        `/admin/reservations/${reservationId}/status`,
        {
            method: "PATCH",
            body: JSON.stringify({ status}),
        }
    );
}

/**
 * Deletes an existing reservation.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteAdminReservation(reservationId: string){
    return adminApi<void>(`/admin/reservations/${reservationId}`, {
        method: "DELETE",
    });
}