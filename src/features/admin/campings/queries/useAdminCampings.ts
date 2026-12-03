/**
 * @file useAdminCampings.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useQuery } from "@tanstack/react-query";

import { getAdminCampings } from "../api/adminCampingApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Fetches and caches the camping list for the management area.
 *
 * @returns The query result containing camping data,
 * loading status and error information.
 */
export function useAdminCampings() {
    return useQuery({
        queryKey: queryKeys.admin.campings.all,
        queryFn: getAdminCampings,
    });
}