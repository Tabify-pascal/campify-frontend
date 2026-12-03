/**
 * @file useAdminFaqs.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-29
 */

import { useQuery } from "@tanstack/react-query";
import { getAdminFaqs } from "../api/adminFaqApi";

/**
 * Fetches and caches the FAQ list for the management area.
 *
 * @returns The query result containing FAQ data,
 * loading status and error information.
 */
export function useAdminFaqs(){
    return useQuery({
        queryKey: ["admin", "faqs"],
        queryFn: getAdminFaqs,
    })
}
