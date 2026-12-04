/**
 * @file useAdminReservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { useQuery } from "@tanstack/react-query";
import { getAdminReservationById } from "../api/adminReservationApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Fetches and caches the management details of a specific reservation.
 *
 * @param reservationId - The unique identifier of the reservation.
 * @returns The query result containing reservation data,
 * loading status and error information.
 */
export function useAdminReservation(reservationId: string) {
    return useQuery({
        queryKey: queryKeys.admin.reservations.detail(reservationId),
        queryFn: () => {
            if (!reservationId) {
                throw new Error("Reservation ID is required");
            }

            return getAdminReservationById(reservationId);
        },
        enabled: !!reservationId,
    });
}
