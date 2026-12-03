/**
 * @file newsSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { z } from "zod";

/**
 * Defines the validation rules for creating and editing news items,
 * including minimum content lengths, a required publication date
 * and optional image input.
 */
export const newsSchema = z.object({
    title: z.string().min(2, "Titel is verplicht"),
    excerpt: z.string().min(10, "Samenvatting is te kort"),
    content: z.string().min(20, "Inhoud is te kort"),
    date: z.string().min(1, "datum is verplicht"),

    // Allow existing news items to be edited without uploading a new image.
    image: z.instanceof(FileList).optional(),
});

/**
 * Represents the news form data before schema validation.
 */
export type NewsFormInput = z.input<typeof newsSchema>;

/**
 * Represents the news form data after schema validation.
 */
export type NewsFormData = z.output<typeof newsSchema>;