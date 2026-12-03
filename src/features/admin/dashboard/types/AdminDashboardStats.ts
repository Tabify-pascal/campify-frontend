/**
 * @file AdminDashboardStats.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-12
 */

/**
 * Represents the summary statistics returned by the dashboard API.
 */
export type AdminDashboardStats = {
    newReservations: number;
    newMessages: number;
    totalNewsItems: number;
    totalSpots: number;
};