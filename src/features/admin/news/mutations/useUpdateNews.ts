/**
 * @file useUpdateNews.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateNews } from "../api/adminNewsApi";
import type { NewsFormData } from "../schemas/newsSchema";
import { queryKeys } from "../../../../app/queryKeys";

type Variables = {
    id: string,
    data: NewsFormData;
};

/**
 * Provides a mutation for updating a news item.
 *
 * @returns The mutation result containing update actions,
 * request status and error information.
 */
export function useUpdateNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: Variables) => updateNews(id, data),
        onSuccess: async (updatedNews) => {
            // Update the management detail cache with the returned news data.
            queryClient.setQueryData(queryKeys.admin.news.detail(updatedNews.id), updatedNews);
            // Invalidate related news queries and dashboard statistics.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.news.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.news.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),
            ]);
        }
    });
}