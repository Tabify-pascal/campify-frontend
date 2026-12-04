/**
 * @file AdminReservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import type { Reservation } from "../../../reservations/types/Reservation";

/**
 * Extends the shared reservation model with additional management
 * information, including booking source, external reservation
 * identification and camping spot details.
 */
export type AdminReservation = Reservation & {
    /** Identifies the channel through which the reservation was created. */
    source: "CAMPIFY" | "BLOOKERS";

    /** The external reservation identifier, when available. */
    externalReservationId: string | null;

    spot: {
        id: string;
        name: string;
    };
};