/**
 * @file useNewsItem.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getNewsItem } from "../api/newsApi";

/**
 * Fetches and caches the details of a specific news item.
 *
 * @param newsId - The news item identifier, if available.
 * @returns The query result containing news item data,
 * loading status and error information.
 */
export function useNewsItem(newsId: string | undefined ){
    return useQuery({
        queryKey: [ "news", newsId],
        queryFn: ()=> getNewsItem(newsId!),
        enabled: !!newsId,
    });
}