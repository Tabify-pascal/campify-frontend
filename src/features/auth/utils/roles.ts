/**
 * @file roles.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-14
 */

import type { UserRole } from "../types/User";

/**
 * Determines whether a user role permits access to the management area.
 *
 * @param role - The assigned user role.
 * @returns True for administrators and managers, otherwise false.
 */
export function canAccessAdmin(role: UserRole) {
    return role === "ADMIN" || role === "MANAGER";
}

/**
 * Determines whether a user has the administrator role.
 *
 * @param role - The assigned user role.
 * @returns True if the user role is ADMIN, otherwise false.
 */
export function isAdmin(role: UserRole) {
    return role === "ADMIN";
}