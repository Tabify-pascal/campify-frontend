/**
 * @file useRegister.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-24
 */

import { useMutation } from "@tanstack/react-query";

import { register } from "../api/authApi";

/**
 * Provides a mutation for registering a new user account.
 *
 * @returns The mutation result containing registration actions,
 * request status and error information.
 */
export function useRegister() {
    return useMutation({
        mutationFn: register,
    });
}