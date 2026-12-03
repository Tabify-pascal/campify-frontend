/**
 * @file adminContactApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { adminApi } from "../../../../api/adminClient";
import type { ContactMessageStatus, AdminContactMessage } from "../types/message";

/**
 * Retrieves the list of contact messages for the management area.
 *
 * @returns A promise containing the list of contact messages.
 * @throws An error if the API request fails.
 */
export function getContactMessages(){
    return adminApi<AdminContactMessage[]>(`/admin/messages`);
}

/**
 * Retrieves the details of a specific contact message.
 *
 * @param messageId - The unique identifier of the contact message.
 * @returns A promise containing the contact message details.
 * @throws An error if the API request fails.
 */
export function getContactMessage(messageId: string){
    return adminApi<AdminContactMessage>(`/admin/messages/${messageId}`);
}

/**
 * Updates the processing status of an existing contact message.
 *
 * @param messageId - The unique identifier of the contact message.
 * @param status - The new message status.
 * @returns A promise containing the updated contact message.
 * @throws An error if the API request fails.
 */
export function updateAdminMessageStatus(
    messageId: string,
    status: ContactMessageStatus,
) {
    return adminApi<AdminContactMessage>(
        `/admin/messages/${messageId}/status`,
        {
            method: "PATCH",
            body: JSON.stringify({ status}),
        }
    );
}

/**
 * Deletes an existing contact message.
 *
 * @param messageId - The unique identifier of the contact message.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteAdminMessage(messageId: string){
    return adminApi<void>(`/admin/messages/${messageId}`, {
        method: "DELETE",
    });
}