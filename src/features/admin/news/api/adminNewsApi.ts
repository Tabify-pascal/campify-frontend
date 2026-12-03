/**
 * @file adminNewsApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { adminApi } from "../../../../api/adminClient";
import type { NewsItem } from "../../../news/types/NewsItem";
import type { NewsFormData } from "../schemas/newsSchema";

/**
 * Converts validated news form data into multipart form data
 * for requests supporting optional image uploads.
 *
 * @param data - The validated news form data.
 * @returns The multipart form data containing news details
 * and an optional image file.
 */
function createNewsFormData(data: NewsFormData){
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("excerpt", data.excerpt);
    formData.append("content", data.content);
    formData.append("date", data.date);

    const image = data.image?.[0];

    // Only include an image when a new file has been selected.
    if(image){
        formData.append("image", image);
    }

    return formData;
}

/**
 * Creates a new news item.
 *
 * @param data - The validated news form data.
 * @returns A promise containing the newly created news item.
 * @throws An error if the API request fails.
 */
export function createNews(data: NewsFormData){
    return adminApi<NewsItem>("/admin/news", {
        method: "POST",
        body: createNewsFormData(data),
    });
}

/**
 * Updates an existing news item with an optional new image.
 *
 * @param id - The unique identifier of the news item.
 * @param data - The validated news form data.
 * @returns A promise containing the updated news item.
 * @throws An error if the API request fails.
 */
export function updateNews(id: string, data: NewsFormData){
    return adminApi<NewsItem>(`/admin/news/${id}`, {
        method: "PUT",
        body: createNewsFormData(data),
    });
}

/**
 * Deletes an existing news item.
 *
 * @param id - The unique identifier of the news item.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteNews(id: string) {
    return adminApi<void>(`/admin/news/${id}`, {
        method: "DELETE",
    });
}