/**
 * @file contactMessageStatusSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { z } from "zod";

/**
 * Defines the supported status values for contact message updates.
 */
export const contactMessageStatusSchema = z.object({
    status: z.enum([
        "NEW",
        "READ",
        "CLOSED"
    ]),
});

/**
 * Represents the contact message status form data
 * before schema validation.
 */
export type ContactMessageStatusFormInput = z.input<typeof contactMessageStatusSchema>;

/**
 * Represents the contact message status form data
 * after schema validation.
 */
export type ContactMessageStatusFormData = z.output<typeof contactMessageStatusSchema>;