/**
 * @file useDeleteMessage.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteAdminMessage } from "../api/adminContactApi";
import { queryKeys } from "../../../../app/queryKeys";

/**
 * Provides a mutation for deleting a contact message.
 *
 * @returns The mutation result containing deletion actions,
 * request status and error information.
 */
export function useDeleteMessage(){
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteAdminMessage,
        onSuccess: async (_, deletedId) => {
            // Remove the cached detail of the deleted contact message.
            queryClient.removeQueries({queryKey: queryKeys.admin.messages.detail(deletedId)});
            // Refresh the message list and dashboard statistics after deletion.
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.messages.all}),
                queryClient.invalidateQueries({ queryKey: queryKeys.admin.dashboard}),
            ])
        },
    });
}
