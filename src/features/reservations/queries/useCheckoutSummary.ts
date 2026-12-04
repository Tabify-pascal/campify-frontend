/**
 * @file useCheckoutSummary.ts
 * @author Pascal Thomasse Mol
 * @since 2026-10-07
 */

import { useQuery } from "@tanstack/react-query";

import { getCheckoutSummary } from "../api/reservationsApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the checkout summary of a specific reservation.
 *
 * @param reservationId - The reservation identifier, if available.
 * @returns The query result containing checkout information,
 * loading status and error information.
 */
export function useCheckoutSummary(
    reservationId: string | undefined
) {
    return useQuery({
        queryKey: queryKeys.reservations.checkout(
            reservationId ?? ""
        ),
        queryFn: () => {
            if (!reservationId) {
                throw new Error(
                    "Reservation ID is required"
                );
            }

            return getCheckoutSummary(
                reservationId
            );
        },
        enabled: !!reservationId,
    });
}