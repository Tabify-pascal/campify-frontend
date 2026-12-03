/**
 * @file useUpdateFaq.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFaq } from "../api/adminFaqApi";
import { type FaqFormData } from "../schemas/faqSchema";
import { queryKeys } from "../../../../app/queryKeys";

type Variables = {
    id: string,
    data: FaqFormData;
}

/**
 * Provides a mutation for updating an FAQ item.
 *
 * @returns The mutation result containing update actions,
 * request status and error information.
 */
export function useUpdateFaq(){
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({ id, data}: Variables)=> updateFaq(id, data),
        onSuccess: async(updatedFaq) => {
            // Update the management detail cache with the returned FAQ data.
            queryClient.setQueryData(queryKeys.admin.faqs.detail(updatedFaq.id), updatedFaq);
            // Invalidate related management and public FAQ queries.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.faqs.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.faqs.all}),
            ]);            
        }
    });
}
