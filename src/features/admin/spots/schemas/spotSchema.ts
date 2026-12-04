/**
 * @file spotSchema.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { z } from "zod";

/**
 * Defines the validation rules for creating and editing camping spots,
 * including camping association, numeric constraints, facilities,
 * optional image input and dynamic features.
 */
export const spotSchema = z.object({
    name: z.string().min(1, "Naam is verplicht"),
    description: z.string().min(1, "Beschrijving is verplicht"),

    campingId: z.string().min(1, "Camping is verplicht"),

    // Convert numeric form input values to numbers during validation.
    capacity: z.coerce.number().min(1),
    pricePerNight: z.coerce.number().min(1),
    size: z.coerce.number().min(1),

    electricity: z.boolean(),
    waterConnection: z.boolean(),

    // Allow existing camping spots to be edited without uploading a new image.
    image: z.instanceof(FileList).optional(),

    features: z.array(
        z.object({
            name: z.string(),
        })
    ).optional(),
});

/**
 * Represents the camping spot form data before schema validation
 * and numeric coercion.
 */
export type SpotFormInput = z.input<typeof spotSchema>;

/**
 * Represents the camping spot form data after schema validation
 * and numeric coercion.
 */
export type SpotFormData = z.output<typeof spotSchema>;