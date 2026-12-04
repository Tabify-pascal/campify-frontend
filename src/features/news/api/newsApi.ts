/**
 * @file newsApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { api } from "../../../api/client";
import type { NewsItem } from "../types/NewsItem";

/**
 * Retrieves the news items for the public website.
 *
 * @returns A promise containing the list of news items.
 * @throws An error if the API request fails.
 */
export async function getNewsItems(): Promise<NewsItem[]> {
    return api<NewsItem[]>("/news");
}

/**
 * Retrieves the details of a specific news item.
 *
 * @param newsId - The unique identifier of the news item.
 * @returns A promise containing the news item details.
 * @throws An error if the API request fails.
 */
export function getNewsItem(newsId: string){
    return api<NewsItem>(`/news/${newsId}`);
}