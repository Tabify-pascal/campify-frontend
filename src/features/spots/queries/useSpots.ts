/**
 * @file useSpots.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getSpots, type GetSpotsParams } from "../api/spotsApi";

import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches camping spots using optional search filters.
 *
 * @param params - Optional camping and booking search criteria.
 * @returns The query result containing matching camping spots,
 * loading status and error information.
 */
export function useSpots(params?: GetSpotsParams) {
    return useQuery({
        queryKey: queryKeys.spots.list(params),
        queryFn: () => getSpots(params),
    });
}