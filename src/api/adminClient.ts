/**
 * @file adminClient.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { api } from "./client";

const ADMIN_API_KEY = import.meta.env.VITE_ADMIN_API_KEY;

/**
 * Sends an API request with the configured admin API key.
 *
 * @typeParam T - The expected response data type.
 * @param endpoint - The API endpoint to request.
 * @param options - Optional HTTP request configuration.
 * @returns A promise containing the response data.
 * @throws An error if the request fails.
 */
export function adminApi<T>(
    endpoint: string,
    options?: RequestInit
) {
    return api<T>(endpoint, {
        ...options,
        headers: {
            Authorization: `Bearer ${ADMIN_API_KEY}`,
            ...options?.headers,
        },
    });
}