/**
 * @file reservationStatusSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-04
 */

import { z } from "zod";

/**
 * Defines the supported status values for reservation updates.
 */
export const reservationStatusSchema = z.object({
    status: z.enum([
        "PENDING",
        "CONFIRMED",
        "CANCELLED",
        "COMPLETED",
    ]),
});

/**
 * Represents the reservation status form data
 * before schema validation.
 */
export type ReservationStatusFormInput = z.input<typeof reservationStatusSchema>;

/**
 * Represents the reservation status form data
 * after schema validation.
 */
export type ReservationStatusFormData = z.output<typeof reservationStatusSchema>;