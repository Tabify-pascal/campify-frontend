/**
 * @file useDeleteFaqs.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteFaq } from "../api/adminFaqApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting an FAQ item.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteFaq() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteFaq,
        onSuccess: async (_, deletedFaq) => {
            // Remove the cached management detail of the deleted FAQ item.
            queryClient.removeQueries({ queryKey: queryKeys.admin.faqs.detail(deletedFaq) });
            // Invalidate FAQ queries in both management and public areas.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.faqs.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.faqs.all }),
            ]);
        }
    });
}
