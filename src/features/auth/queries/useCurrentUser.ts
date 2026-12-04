/**
 * @file useCurrentUser.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-20
 */

import { useQuery } from "@tanstack/react-query";

import { getCurrentUser } from "../api/authApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Fetches and caches the user associated with the current
 * authentication session.
 *
 * Provides a shared authentication state for navigation,
 * account components and protected routes.
 *
 * @returns The query result containing user data,
 * loading status and error information.
 */
export function useCurrentUser() {
    return useQuery({
        queryKey: queryKeys.auth.currentUser,
        queryFn: getCurrentUser,

        // Avoid automatic retries when no authenticated session exists.
        retry: false,
    });
}