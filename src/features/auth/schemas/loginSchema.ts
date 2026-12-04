/**
 * @file loginSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-20
 */

import { z } from "zod";

/**
 * Defines the validation rules for login credentials.
 */
export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .email("Vul een geldig e-mailadres in"),

    password: z
        .string()
        .min(1, "Wachtwoord is verplicht"),
});

export type LoginFormData = z.infer<typeof loginSchema>;