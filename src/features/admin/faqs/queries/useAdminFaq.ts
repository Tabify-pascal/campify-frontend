/**
 * @file useAdminFaq.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { useQuery } from "@tanstack/react-query";
import { getAdminFaqById } from "../api/adminFaqApi";

/**
 * Fetches and caches the management details of a specific FAQ item.
 *
 * @param faqId - The FAQ identifier, if available.
 * @returns The query result containing FAQ data,
 * loading status and error information.
 */
export function useAdminFaq(faqId: string | undefined) {
    return useQuery({
        queryKey: ["admin", "faqs", faqId],
        queryFn: () => {
            if (!faqId) {
                throw new Error("Faq ID is required");
            }

            return getAdminFaqById(faqId);
        },
        // Prevent automatic requests until an FAQ identifier is available.
        enabled: !!faqId,
    });
}
