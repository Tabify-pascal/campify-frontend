/**
 * @file useUpdateSpot.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSpot } from "../api/adminSpotApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Defines the mutation input using the data parameter type
 * of the underlying API function.
 */
type UpdateSpotVariables = {
    id: string;
    data: Parameters<typeof updateSpot>[1];
}

/**
 * Provides a mutation for updating a camping spot.
 *
 * @returns The mutation result containing update actions,
 * request status and error information.
 */
export function useUpdateSpot(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({id, data}: UpdateSpotVariables) =>
            updateSpot(id, data),

        onSuccess: async (updatedSpot) => {
            // Update the management detail cache with the returned camping spot data.
            queryClient.setQueryData(
                queryKeys.admin.spots.detail(updatedSpot.id),
                updatedSpot
            );

            // Invalidate related management and public camping spot queries.
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.admin.spots.all,
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.spots.all
                }),
            ]);
        },
    });
}

