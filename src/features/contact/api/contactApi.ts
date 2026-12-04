/**
 * @file contactApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { api } from "../../../api/client";
import type { ContactFormData } from "../schemas/contactSchema";

/**
 * Represents a submitted contact message returned by the API.
 */
export type ContactMessage = ContactFormData & {
    id: string;
    status: "NEW" | "READ" | "CLOSED";
    createdAt: string;
    updatedAt: string;
};

/**
 * Submits a new contact message for the selected camping.
 *
 * @param data - The validated contact form data.
 * @returns A promise containing the newly created contact message.
 * @throws An error if the API request fails.
 */
export function createContactMessage(data: ContactFormData){
    return api<ContactMessage>("/contact", {
        method: "POST",
        body: JSON.stringify(data),
    });
}