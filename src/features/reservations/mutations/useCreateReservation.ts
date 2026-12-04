/**
 * @file useCreateReservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useMutation } from "@tanstack/react-query";
import { createReservation } from "../api/reservationsApi";

/**
 * Provides a mutation for creating a new reservation.
 *
 * @returns The mutation result containing reservation creation actions,
 * request status and error information.
 */
export function useCreateReservation(){
    return useMutation({
        mutationFn: createReservation,
    })
}