/**
 * @file registerSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-28
 */

import { z } from "zod";

/**
 * Defines the validation rules for account registration,
 * including required personal details, address information
 * and login credentials.
 */
export const registerSchema = z.object({
    firstName: z
        .string()
        .trim()
        .min(1, "Voornaam is verplicht"),

    lastName: z
        .string()
        .trim()
        .min(1, "Achternaam is verplicht"),

    email: z
        .string()
        .trim()
        .email("Vul een geldig e-mailadres in"),

    street: z
        .string()
        .trim()
        .min(1, "Straat is verplicht"),

    houseNumber: z
        .string()
        .trim()
        .min(1, "Huisnummer is verplicht"),

    postalCode: z
        .string()
        .trim()
        .min(1, "Postcode is verplicht"),

    city: z
        .string()
        .trim()
        .min(1, "Woonplaats is verplicht"),

    password: z
        .string()
        .min(8, "Wachtwoord moet minimaal 8 tekens bevatten"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;