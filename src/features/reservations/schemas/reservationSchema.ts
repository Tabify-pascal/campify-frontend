/**
 * @file reservationSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { z } from "zod";

/**
 * Defines the validation rules for reservation form data,
 * including required customer and address information,
 * stay dates, guest count and optional notes.
 */
export const reservationSchema = z.object({
    firstName: z.string().min(1, "Voornaam is verplicht"),
    lastName: z.string().min(1, "Achternaam is verplicht"),
    email: z.string().email("Vul een geldig emailadres in"),
    phone: z.string().min(8, "Vul een geldig telefoonnummer in"),

    street: z.string().trim().min(1, "Straat is verplicht"),
    houseNumber: z.string().trim().min(1, "Huisnummer is verplicht"),
    postalCode: z.string().trim().min(1, "Postcode is verplicht"),
    city: z.string().trim().min(1, "Woonplaats is verplicht"),

    guests: z.coerce.number().min(1).max(8),
    arrivalDate: z.string().min(1, "kies een aankomstdatum"),
    departureDate: z.string().min(1, "Kies een vertrekdatum"),
    notes: z.string().optional(),
});

/**
 * Represents the reservation form data before schema
 * validation and type coercion.
 */
export type ReservationFormInput = z.input<typeof reservationSchema>;

/**
 * Represents the reservation form data after schema
 * validation and type coercion.
 */
export type ReservationFormData = z.output<typeof reservationSchema>;