/**
 * @file campingsApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { api } from "../../../api/client";

import type { Camping } from "../types/Camping";

/**
 * Retrieves the list of campings for the public website.
 *
 * @returns A promise containing the list of campings.
 * @throws An error if the API request fails.
 */
export function getCampings() {
    return api<Camping[]>("/campings");
}

/**
 * Retrieves the public details of a specific camping.
 *
 * @param campingId - The unique identifier of the camping.
 * @returns A promise containing the camping details.
 * @throws An error if the API request fails.
 */
export function getCamping(campingId: string) {
    return api<Camping>(`/campings/${campingId}`);
}