/**
 * @file useDeleteCamping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteCamping } from "../api/adminCampingApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting a camping and synchronizes
 * the affected query caches after successful deletion.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteCamping() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteCamping,

        onSuccess: async (_, deletedCampingId) => {
            // Remove the cached management detail of the deleted camping.
            queryClient.removeQueries({
                queryKey:
                    queryKeys.admin.campings.detail(
                        deletedCampingId
                    ),
            });

            // Invalidate camping queries.
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: queryKeys.admin.campings.all,
                }),
                queryClient.invalidateQueries({
                    queryKey: queryKeys.campings.all,
                }),
            ]);
        },
    });
}