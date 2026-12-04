/**
 * @file useDeleteReservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { useMutation, useQueryClient } from "@tanstack/react-query"; 
import { deleteAdminReservation } from "../api/adminReservationApi"
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting a reservation and synchronizes
 * the affected reservation and dashboard caches after successful deletion.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteReservation() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAdminReservation,
        onSuccess: async (_, deletedId) => {
            // Remove the cached detail of the deleted reservation.
            queryClient.removeQueries({queryKey: queryKeys.admin.reservations.detail(deletedId)});
            // Refresh the reservation list and dashboard statistics after deletion.
            await Promise.all ([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.reservations.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),       
            ]);
        },
    });
}