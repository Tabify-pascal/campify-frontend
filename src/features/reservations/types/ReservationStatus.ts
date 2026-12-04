/**
 * @file ReservationStatus.ts
 * @author Pascal Thomasse Mol
 * @since 2026-10-07
 */

/**
 * Defines the supported lifecycle statuses of a reservation.
 */
export type ReservationStatus =
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED";