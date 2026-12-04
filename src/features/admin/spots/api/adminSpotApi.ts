/**
 * @file adminSpotApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { adminApi } from "../../../../api/adminClient";
import type { Spot } from "../../../spots/types/Spot";
import type { SpotFormData } from "../schemas/spotSchema";

/**
 * Converts validated camping spot form data into multipart form data
 * for requests supporting optional image uploads.
 *
 * @param data - The validated camping spot form data.
 * @returns The multipart form data containing spot details,
 * facilities, features and an optional image file.
 */
function createSpotFormData(data: SpotFormData) {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("description", data.description);

    // Convert numeric values to strings for multipart form submission.
    formData.append("capacity", String(data.capacity));
    formData.append("pricePerNight", String(data.pricePerNight));
    formData.append("size", String(data.size));
    formData.append("campingId", data.campingId);

    formData.append(
        "electricity",
        String(data.electricity)
    );

    formData.append(
        "waterConnection",
        String(data.waterConnection)
    );

    // Serialize feature names as JSON and exclude empty entries.
    formData.append(
        "features",
        JSON.stringify(
            data.features!
                .map(({ name }) => name.trim())
                .filter((name) => name.length > 0)
        )
    );

    const image = data.image?.[0];

    // Only include an image when a new file has been selected.
    if (image) {
        formData.append("image", image);
    }

    return formData;
}

/**
 * Retrieves the camping spot list for the management area.
 *
 * @returns A promise containing the list of camping spots.
 * @throws An error if the API request fails.
 */
export function getAdminSpots() {
    return adminApi<Spot[]>("/admin/spots");
}

/**
 * Retrieves the management details of a specific camping spot.
 *
 * @param spotId - The unique identifier of the camping spot.
 * @returns A promise containing the camping spot details.
 * @throws An error if the API request fails.
 */
export function getAdminSpot(spotId: string) {
    return adminApi<Spot>(`/admin/spots/${spotId}`);
}

/**
 * Creates a new camping spot.
 *
 * @param data - The validated camping spot form data.
 * @returns A promise containing the newly created camping spot.
 * @throws An error if the API request fails.
 */
export function createSpot(data: SpotFormData){
    return adminApi<Spot>("/admin/spots", {
        method: "POST",
        body: createSpotFormData(data),
    });
}

/**
 * Updates an existing camping spot with an optional new image.
 *
 * @param id - The unique identifier of the camping spot.
 * @param data - The validated camping spot form data.
 * @returns A promise containing the updated camping spot.
 * @throws An error if the API request fails.
 */
export function updateSpot(id: string, data: SpotFormData){
    return adminApi<Spot>(`/admin/spots/${id}`, {
        method: "PUT",
        body: createSpotFormData(data),
    });
}

/**
 * Deletes an existing camping spot.
 *
 * @param id - The unique identifier of the camping spot.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteSpot(id: string) {
    return adminApi<void>(`/admin/spots/${id}`, {
        method: "DELETE",
    });
}