/**
 * @file useSpotAvailability.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getSpotAvailability } from "../api/spotsApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the availability of a camping spot
 * within a specified date range.
 *
 * @param spotId - The camping spot identifier, if available.
 * @param startDate - The start date of the requested period.
 * @param endDate - The end date of the requested period.
 * @returns The query result containing availability data,
 * loading status and error information.
 */
export function useSpotAvailability(
    spotId: string | undefined,
    startDate: string,
    endDate: string
) {
    return useQuery({
        queryKey: queryKeys.spots.availability(spotId, startDate, endDate),
        queryFn: () => getSpotAvailability(spotId!, startDate, endDate),
        enabled: !!spotId && !!startDate && !!endDate, 
    });
}