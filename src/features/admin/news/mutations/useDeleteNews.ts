/**
 * @file useDeleteNews.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNews } from "../api/adminNewsApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting a news item.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteNews() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteNews,
        onSuccess: async (_, deletedId) => {
            // Remove the cached public detail of the deleted news item.
            queryClient.removeQueries({ queryKey: ["news", deletedId] });
            // Invalidate management and public news queries and dashboard statistics.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.news.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.news.all }),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),
            ]);
        },
    });
}