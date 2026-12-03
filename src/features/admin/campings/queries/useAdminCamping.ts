/**
 * @file useAdminCamping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useQuery } from "@tanstack/react-query";

import { getAdminCamping } from "../api/adminCampingApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Fetches and caches the management details of a specific camping.
 *
 * @param campingId - The camping identifier, if available.
 * @returns The query result containing camping data,
 * loading status and error information.
 */
export function useAdminCamping(
    campingId: string | undefined
) {
    return useQuery({
        queryKey: queryKeys.admin.campings.detail(
            campingId ?? ""
        ),
        queryFn: () => {
            if (!campingId) {
                throw new Error("Camping ID is required");
            }

            return getAdminCamping(campingId);
        },
        enabled: !!campingId,
    });
}