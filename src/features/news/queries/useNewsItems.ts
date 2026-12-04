/**
 * @file useNewsItems.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getNewsItems } from "../api/newsApi";

/**
 * Fetches and caches the news item list for the public website.
 *
 * @returns The query result containing news items,
 * loading status and error information.
 */
export function useNewsItems(){
    return useQuery({
        queryKey: ["news"],
        queryFn: getNewsItems,
    });
}