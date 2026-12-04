/**
 * @file spotsApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { api } from "../../../api/client";

import type { Spot } from "../types/Spot";
import type { Availability } from "../types/Availability";

/**
 * Defines the optional filters for retrieving camping spots
 * by camping, stay dates and guest count.
 */
export type GetSpotsParams = {
    campingId?: string | null;
    arrivalDate?: string | null;
    departureDate?: string | null;
    guests?: string | null;
};

/**
 * Retrieves camping spots using optional search criteria.
 *
 * @param params - Optional camping and booking search filters.
 * @returns A promise containing the matching camping spots.
 * @throws An error if the API request fails.
 */
export function getSpots(params?: GetSpotsParams) {
    const searchParams = new URLSearchParams();

    // Only include filters that have been provided.
    if (params?.campingId) {
        searchParams.set("campingId", params.campingId);
    }

    if (params?.arrivalDate) {
        searchParams.set("arrivalDate", params.arrivalDate);
    }

    if (params?.departureDate) {
        searchParams.set("departureDate", params.departureDate);
    }

    if (params?.guests) {
        searchParams.set("guests", params.guests);
    }

    const queryString = searchParams.toString();

    return api<Spot[]>(
        `/spots${queryString ? `?${queryString}` : ""}`
    );
}

/**
 * Retrieves the details of a specific camping spot.
 *
 * @param spotId - The unique identifier of the camping spot.
 * @returns A promise containing the camping spot details.
 * @throws An error if the API request fails.
 */
export function getSpot(spotId: string) {
    return api<Spot>(`/spots/${spotId}`);
}

/**
 * Retrieves the availability of a camping spot within
 * a specified date range.
 *
 * @param spotId - The unique identifier of the camping spot.
 * @param startDate - The start date of the requested period.
 * @param endDate - The end date of the requested period.
 * @returns A promise containing the availability information.
 * @throws An error if the API request fails.
 */
export function getSpotAvailability(
    spotId: string,
    startDate: string,
    endDate: string
) {
    return api<Availability>(
        `/spots/${spotId}/availability?startDate=${startDate}&endDate=${endDate}`
    );
}