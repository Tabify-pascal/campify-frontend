/**
 * @file useCreateCamping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createCamping } from "../api/adminCampingApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for creating a camping and invalidates
 * the relevant management and public queries after success.
 *
 * @returns The mutation result containing creation actions,
 * request status and error information.
 */
export function useCreateCamping() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createCamping,
        onSuccess: async () => {
            // Refresh camping data.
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