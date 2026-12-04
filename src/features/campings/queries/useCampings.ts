/**
 * @file useCampings.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useQuery } from "@tanstack/react-query";

import { getCampings } from "../api/campingsApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the camping list for the public website.
 *
 * @returns The query result containing campings,
 * loading status and error information.
 */
export function useCampings() {
    return useQuery({
        queryKey: queryKeys.campings.all,
        queryFn: getCampings,
    });
}

