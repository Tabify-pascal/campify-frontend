/**
 * @file authApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-20
 */

import { api } from "../../../api/client";

import type { AuthResponse } from "../types/User";
import type { LoginFormData } from "../schemas/loginSchema";
import type { RegisterFormData } from "../schemas/registerSchema";

/**
 * Authenticates a user using the supplied login credentials.
 *
 * @param data - The validated login credentials.
 * @returns A promise containing the authenticated user data.
 * @throws An error if the API request fails.
 */
export function login(data: LoginFormData) {
    return api<AuthResponse>("/auth/login", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

/**
 * Registers a new user account.
 *
 * @param data - The validated registration data.
 * @returns A promise containing the registration response.
 * @throws An error if the API request fails.
 */
export function register(data: RegisterFormData) {
    return api<AuthResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

/**
 * Requests termination of the current authentication session.
 *
 * @returns A promise that resolves when logout succeeds.
 * @throws An error if the API request fails.
 */
export function logout() {
    return api<void>("/auth/logout", {
        method: "POST",
    });
}

/**
 * Retrieves the user associated with the current authentication session.
 *
 * @returns A promise containing the authenticated user data.
 * @throws An error if the API request fails.
 */
export function getCurrentUser() {
    return api<AuthResponse>("/auth/me");
}

/**
 * Represents the response returned by the email verification endpoint.
 */
export type VerifyEmailResponse = {
    message: string;
};

/**
 * Submits an email verification token to activate a registered account.
 *
 * @param token - The token received through the email verification link.
 * @returns A promise containing the verification response.
 * @throws An error if the API request fails.
 */
export function verifyEmail(token: string) {
    return api<VerifyEmailResponse>("/auth/verify-email", {
        method: "POST",
        body: JSON.stringify({ token }),
    });
}

/**
 * Represents the response returned by the verification resend endpoint.
 */
export type ResendVerificationResponse = {
    message: string;
};

/**
 * Requests a new email verification link for the supplied email address.
 *
 * @param email - The email address submitted for verification.
 * @returns A promise containing the verification resend response.
 * @throws An error if the API request fails.
 */
export function resendVerification(email: string) {
    return api<ResendVerificationResponse>(
        "/auth/resend-verification",
        {
            method: "POST",
            body: JSON.stringify({ email }),
        },
    );
}