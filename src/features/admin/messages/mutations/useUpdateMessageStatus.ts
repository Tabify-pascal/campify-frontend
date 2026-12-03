/**
 * @file useUpdateMessageStatus.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAdminMessageStatus } from "../api/adminContactApi";
import type { ContactMessageStatus } from "../types/message";
import { queryKeys } from "../../../../app/queryKeys";

type UpdateMessageStatusInput = {
    messageId: string;
    status: ContactMessageStatus;
};

/**
 * Provides a mutation for updating the status of a contact message
 * and synchronizes the affected message caches after success.
 *
 * @returns The mutation result containing status update actions,
 * request status and error information.
 */
export function useUpdateMessageStatus(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ messageId, status}:UpdateMessageStatusInput) => updateAdminMessageStatus(messageId, status),
        onSuccess: async(updatedMessage, variables) => {
            // Update the message detail cache with the returned message data.
            queryClient.setQueryData(
                queryKeys.admin.messages.detail(variables.messageId),
                updatedMessage
            );
            // Refresh the message list to reflect the updated status.
            await queryClient.invalidateQueries({ queryKey: queryKeys.admin.messages.all});
        },
    });    
}

