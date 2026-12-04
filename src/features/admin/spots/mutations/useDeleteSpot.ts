/**
 * @file useDeleteSpot.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteSpot } from "../api/adminSpotApi";
import type { Spot } from "../../../spots/types/Spot";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting a camping spot and synchronizes
 * the affected query caches after successful deletion.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteSpot() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteSpot,
        onSuccess: async (_, deletedSpotId) => {

            // Remove the deleted camping spot from the cached management list
            queryClient.setQueriesData<Spot[]>(
                { queryKey: queryKeys.admin.spots.all },
                (currentSpots) =>
                    currentSpots?.filter((spot) => spot.id !== deletedSpotId) ?? []
            );

            // Invalidate camping spot queries.
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.admin.spots.all,
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.spots.all,
                }),
            ]);
        },
    });
}