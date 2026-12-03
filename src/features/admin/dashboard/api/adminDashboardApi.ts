/**
 * @file adminDashboardApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

import { adminApi } from "../../../../api/adminClient";
import type { AdminDashboardStats } from "../types/AdminDashboardStats";

/**
 * Retrieves the summary statistics for the management dashboard.
 *
 * @returns A promise containing the dashboard statistics.
 * @throws An error if the API request fails.
 */
export function getAdminDashboardStats(){
    return adminApi<AdminDashboardStats>("/admin/dashboard");
}