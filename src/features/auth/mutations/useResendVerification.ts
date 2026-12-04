/**
 * @file useResendVerification.ts
 * @author Pascal Thomasse Mol
 * @since 2026-11-09
 */

import { useMutation } from "@tanstack/react-query";

import { resendVerification } from "../api/authApi";

/**
 * Provides a mutation for requesting a new email verification link.
 *
 * @returns The mutation result containing verification resend actions,
 * request status and error information.
 */
export function useResendVerification() {
    return useMutation({
        mutationFn: resendVerification,
    });
}