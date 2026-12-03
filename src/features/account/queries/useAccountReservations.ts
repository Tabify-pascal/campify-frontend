/**
 * @file useAccountReservations.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-24
 */

import { useQuery } from "@tanstack/react-query";

import { getAccountReservations } from "../api/accountApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the reservations of the authenticated account.
 *
 * @returns The query result containing reservation data,
 * loading status and error information.
 */
export function useAccountReservations(){
    return useQuery({
        queryKey: queryKeys.account.reservations,
        queryFn: getAccountReservations,
    });
}