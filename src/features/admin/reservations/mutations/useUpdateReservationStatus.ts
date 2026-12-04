/**
 * @file useUpdateReservationStatus.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAdminReservationStatus } from "../api/adminReservationApi";
import type { ReservationStatus } from "../../../reservations/types/ReservationStatus";
import { queryKeys } from "../../../../app/queryKeys";

type UpdateReservationStatusInput = {
    reservationId: string;
    status: ReservationStatus;
};

/**
 * Provides a mutation for updating the status of a reservation
 * and synchronizes the affected query caches after success.
 *
 * @returns The mutation result containing status update actions,
 * request status and error information.
 */
export function useUpdateReservationStatus(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn:({ reservationId, status}: UpdateReservationStatusInput) => updateAdminReservationStatus(reservationId, status),
        onSuccess: async (updatedReservation, variables) => {
            // Update the reservation detail cache with the returned reservation data.
            queryClient.setQueryData(
                queryKeys.admin.reservations.detail(variables.reservationId),
                updatedReservation
            );
            // Refresh the reservation list and dashboard statistics to reflect the updated status.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.reservations.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),
            ])
            
        },
    });
}
