/**
 * @file Spot.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Represents an additional feature associated with a camping spot.
 */
export type SpotFeature = {
    id: string;
    name: string;
    spotId: string;
};

/**
 * Represents the camping information included in a camping spot response.
 */
export type SpotCamping = {
    id: string;
    name: string;
    slug: string;
    logoUrl: string | null;
};

/**
 * Represents a camping spot returned by the API, including
 * its capacity, pricing, dimensions, facilities, associated
 * camping and additional features.
 *
 * Shared between the public website and the management area.
 */
export type Spot = {
    id: string;
    name: string;
    description: string;
    capacity: number;
    pricePerNight: number;
    imageUrl: string;
    size: number;
    electricity: boolean;
    waterConnection: boolean;

    campingId: string;
    camping: SpotCamping;

    features: SpotFeature[];
};