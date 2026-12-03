/**
 * @file useCreateNews.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNews } from "../api/adminNewsApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for creating a news item.
 *
 * @returns The mutation result containing creation actions,
 * request status and error information.
 */
export function useCreateNews(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createNews, 
        onSuccess: async() => {
            // Refresh management and public news data, including dashboard statistics.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.news.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.news.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),
            ]);            
        },
    });
}