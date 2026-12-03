/**
 * @file adminFaqApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { adminApi } from "../../../../api/adminClient";
import type { FaqItem } from "../../../faq/types/FaqItem";
import type { FaqFormData } from "../schemas/faqSchema";

/**
 * Retrieves the list of frequently asked questions
 * for the management area.
 *
 * @returns A promise containing the list of FAQ items.
 * @throws An error if the API request fails.
 */
export function getAdminFaqs(){
    return adminApi<FaqItem[]>(`/admin/faqs`);
}

/**
 * Retrieves the management details of a specific FAQ item.
 *
 * @param faqId - The unique identifier of the FAQ item.
 * @returns A promise containing the FAQ item.
 * @throws An error if the API request fails.
 */
export function getAdminFaqById(faqId: string){
    return adminApi<FaqItem>(`/admin/faqs/${faqId}`);
}

/**
 * Creates a new frequently asked question.
 *
 * @param data - The validated FAQ form data.
 * @returns A promise containing the newly created FAQ item.
 * @throws An error if the API request fails.
 */
export function createFaq(data: FaqFormData){
    return adminApi<FaqItem>("/admin/faqs", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

/**
 * Updates an existing frequently asked question.
 *
 * @param faqId - The unique identifier of the FAQ item.
 * @param data - The validated FAQ form data.
 * @returns A promise containing the updated FAQ item.
 * @throws An error if the API request fails.
 */
export function updateFaq(faqId: string, data: FaqFormData){
    return adminApi<FaqItem>(`/admin/faqs/${faqId}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

/**
 * Deletes an existing frequently asked question.
 *
 * @param faqId - The unique identifier of the FAQ item.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteFaq(faqId: string) {
    return adminApi<void>(`/admin/faqs/${faqId}`, {
        method: "DELETE",
    });
}