/**
 * @file bookingSearchSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { z } from "zod";

/**
 * Defines the validation rules for booking search criteria,
 * requiring arrival and departure dates and a guest count
 * between one and six.
 */
export const bookingSearchSchema = z.object({
    arrivalDate: z.string().min(1, "Kies een aankomstdatum"),
    departureDate: z.string().min(1, "Kies een vertrekdatum"),
    guests: z.coerce.number().min(1).max(6),
});

/**
 * Represents the booking search form data before schema
 * validation and type coercion.
 */
export type BookingSearchFormInput = z.input<typeof bookingSearchSchema>;

/**
 * Represents the booking search form data after schema
 * validation and type coercion.
 */
export type BookingSearchFormData = z.output<typeof bookingSearchSchema>;