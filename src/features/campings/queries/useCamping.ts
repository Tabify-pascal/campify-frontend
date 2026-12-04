/**
 * @file useCamping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useQuery } from "@tanstack/react-query";

import { getCamping } from "../api/campingsApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the public details of a specific camping.
 *
 * @param campingId - The camping identifier, if available.
 * @returns The query result containing camping data,
 * loading status and error information.
 */
export function useCamping(
    campingId: string | undefined
) {
    return useQuery({
        queryKey: queryKeys.campings.detail(
            campingId ?? ""
        ),
        queryFn: () => {
            if (!campingId) {
                throw new Error("Camping ID is required");
            }

            return getCamping(campingId);
        },
        enabled: !!campingId,
    });
}