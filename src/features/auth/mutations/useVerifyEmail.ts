/**
 * @file useVerifyEmail.ts
 * @author Pascal Thomasse Mol
 * @since 2026-11-09
 */

import { useMutation } from "@tanstack/react-query";

import { verifyEmail } from "../api/authApi";

/**
 * Provides a mutation for submitting an email verification token.
 *
 * @returns The mutation result containing verification actions,
 * request status and error information.
 */
export function useVerifyEmail() {
    return useMutation({
        mutationFn: verifyEmail,
    });
}