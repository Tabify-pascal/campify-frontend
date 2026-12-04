/**
 * @file queryClient.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { QueryClient } from "@tanstack/react-query";

/**
 * Provides the shared TanStack Query client for the application.
 *
 */
export const queryClient = new QueryClient();