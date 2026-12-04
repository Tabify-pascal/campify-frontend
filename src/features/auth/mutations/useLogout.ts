/**
 * @file useLogout.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-20
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../api/authApi";

/**
 * Provides a mutation for terminating the current authentication session.
 *
 * @returns The mutation result containing logout actions,
 * request status and error information.
 */
export function useLogout() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: logout,

        onSuccess: () => {
            // Clear cached data to prevent user-specific information
            // from remaining available after logout.
            queryClient.clear();
        },
    });
}