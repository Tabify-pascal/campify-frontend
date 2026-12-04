/**
 * @file useSpot.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getSpot } from "../api/spotsApi"; 
import { queryKeys } from "../../../app/queryKeys";


/**
 * Fetches and caches the details of a specific camping spot.
 *
 * @param spotId - The camping spot identifier, if available.
 * @returns The query result containing camping spot data,
 * loading status and error information.
 */
export function useSpot(spotId: string | undefined) {
    return useQuery({
        queryKey: queryKeys.spots.detail(spotId!),
        queryFn: () => getSpot(spotId!),
        enabled: !!spotId,
    });
}