/**
 * @file useFaqs.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useQuery } from "@tanstack/react-query";
import { getFaqItems } from "../api/faqApi";

/**
 * Fetches and caches the frequently asked questions.
 *
 * @returns The query result containing FAQ items,
 * loading status and error information.
 */
export function useFaqItems(){
    return useQuery({
        queryKey: ["faq"],
        queryFn: getFaqItems,
    })
}

