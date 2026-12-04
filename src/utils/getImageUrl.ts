/**
 * @file getImageUrl.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { ASSET_URL } from "../app/env";

/**
 * Resolves an image URL for use within the application.
 *
 * Preserves absolute HTTP and HTTPS URLs, data-prefixed URLs
 * and local asset paths. Prefixes uploaded image paths with
 * the configured asset base URL.
 *
 * @param imageUrl - The original image URL or path, if available.
 * @param fallback - The fallback image path used when no URL is provided.
 * Defaults to the Campify image.
 * @returns The resolved image URL or fallback path.
 */
export function getImageUrl(
    imageUrl: string | null | undefined,
    fallback = "/images/campify.png"
) {
    if (!imageUrl) {
        return fallback;
    }

    // Preserve URLs that do not require the configured asset base URL.
    if (
        imageUrl.startsWith("http://") ||
        imageUrl.startsWith("https://") ||
        imageUrl.startsWith("data")
    ) {
        return imageUrl;
    }

    // Uploaded images are served from the configured backend asset location.
    if (imageUrl.startsWith("/uploads/")) {
        return `${ASSET_URL}${imageUrl}`;
    }

    return imageUrl;
}