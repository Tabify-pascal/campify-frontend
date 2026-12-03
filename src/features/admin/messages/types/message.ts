/**
 * @file message.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

/**
 * Represents the processing status of a contact message.
 */
export type ContactMessageStatus = 
    | "NEW"
    | "READ"
    | "CLOSED";

/**
 * Represents a contact message returned by the management API,
 * including sender details, message content, processing status
 * and timestamps.
 */
export type AdminContactMessage = {
    id: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: ContactMessageStatus;
    createdAt: string;
    updatedAt: string;
};