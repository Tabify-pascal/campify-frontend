/**
 * @file useContactMessage.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { useQuery } from "@tanstack/react-query";
import { getContactMessage } from "../api/adminContactApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Fetches and caches the details of a specific contact message.
 *
 * @param messageId - The contact message identifier, if available.
 * @returns The query result containing message data,
 * loading status and error information.
 */
export function useContactMessage(messageId: string | undefined) {
    return useQuery({
        queryKey: queryKeys.admin.messages.detail(messageId ?? ""),
        queryFn: () => {
            if (!messageId){
                throw new Error("Message ID is required");
            }

            return getContactMessage(messageId);
        },
        // Prevent automatic requests until a message identifier is available.
        enabled: !!messageId,
    });
}
