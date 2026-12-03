/**
 * @file useUpdateCamping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateCamping } from "../api/adminCampingApi";
import type { CampingFormData } from "../schemas/campingSchema";
import { queryKeys } from "../../../../app/queryKeys";

type Variables = {
    id: string;
    data: CampingFormData;
};

/**
 * Updates a camping and synchronizes the query caches.
 *
 * @returns The mutation result containing update actions,
 * request status and error information.
 */
export function useUpdateCamping() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: Variables) =>
            updateCamping(id, data),

        onSuccess: async (updatedCamping) => {
            // Update the management detail cache
            queryClient.setQueryData(
                queryKeys.admin.campings.detail(
                    updatedCamping.id
                ),
                updatedCamping
            );

            // Invalidate related camping queries.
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