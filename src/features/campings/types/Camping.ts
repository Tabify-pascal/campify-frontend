/**
 * @file Camping.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

/**
 * Represents a camping returned by the API.
 *
 * Shared between the public website and the management area.
 */
export type Camping = {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    logoUrl: string | null;
    createdAt: string;
    updatedAt: string;
};