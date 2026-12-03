/**
 * @file faqSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { z } from "zod";

/**
 * Defines the validation rules for creating and editing FAQ items,
 * requiring both a question and an answer.
 */
export const faqSchema = z.object({
    question: z.string().min(1, "De vraag is verplicht"),
    answer: z.string().min(1, "Antwoord is verplicht"),
})

/**
 * Represents the FAQ form data before schema validation.
 */
export type FaqFormInput = z.input<typeof faqSchema>;

/**
 * Represents the FAQ form data after schema validation.
 */
export type FaqFormData = z.output<typeof faqSchema>;