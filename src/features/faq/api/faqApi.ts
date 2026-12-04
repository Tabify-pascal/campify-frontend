/**
 * @file faqApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { api } from "../../../api/client";
import type { FaqItem } from "../types/FaqItem";

/**
 * Retrieves the frequently asked questions for the public website.
 *
 * @returns A promise containing the list of FAQ items.
 * @throws An error if the API request fails.
 */
export async function getFaqItems(): Promise<FaqItem[]> {
    return api<FaqItem[]>("/faq");
}