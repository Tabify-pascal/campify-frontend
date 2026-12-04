/**
 * @file Availability.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Represents the availability information returned by the API
 * for a camping spot within a requested date range.
 */
export type Availability = {
    spotId: string;
    startDate: string;
    endDate: string;
    unavailableDates: string[];
};