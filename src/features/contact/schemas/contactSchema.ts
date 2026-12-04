/**
 * @file contactSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { z } from "zod";

/**
 * Defines the validation rules for contact messages.
 */
export const contactSchema = z.object({
    campingId: z
        .string()
        .min(1, "Kies een camping"),

    name: z
        .string()
        .min(1, "Naam is verplicht"),

    email: z
        .string()
        .email("Vul een geldig e-mailadres in"),

    subject: z
        .string()
        .min(1, "Onderwerp is verplicht"),

    message: z
        .string()
        .min(1, "Bericht is verplicht"),
});

/**
 * Represents the contact form data from the validation schema.
 */
export type ContactFormData =
    z.infer<typeof contactSchema>;