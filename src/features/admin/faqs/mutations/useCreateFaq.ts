/**
 * @file useCreateFaq.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createFaq } from "../api/adminFaqApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for creating an FAQ item.
 *
 * @returns The mutation result containing creation actions,
 * request status and error information.
 */
export function useCreateFaq() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createFaq,
        onSuccess: async () => {
            // Refresh both management and public FAQ data.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.faqs.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.faqs.all }),
            ]);
        },
    });
}
