/**
 * @file useLogin.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-20
 */

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { login } from "../api/authApi";
import { queryKeys } from "../../../app/queryKeys";

/**
 * Provides a mutation for authenticating a user.
 *
 * @returns The mutation result containing login actions,
 * request status and error information.
 */
export function useLogin() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: login,

        onSuccess: (response) => {
            queryClient.setQueryData(
                queryKeys.auth.currentUser,
                response
            );
        },
    });
}