/**
 * @file adminCampingApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { api } from "../../../../api/client";

import type { Camping } from "../../../campings/types/Camping";
import type { CampingFormData } from "../schemas/campingSchema";

/**
 * Converts validated camping form data into multipart form data
 * for requests supporting optional logo uploads.
 *
 * @param data - The validated camping form data.
 * @returns The multipart form data containing camping details
 * and an optional logo file.
 */
function createCampingFormData(
    data: CampingFormData
) {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("slug", data.slug);

    formData.append(
        "description",
        data.description ?? ""
    );

    const logo = data.logo?.[0];

    // Only include a logo when a new file has been selected.
    if (logo) {
        formData.append("logo", logo);
    }

    return formData;
}

/**
 * Retrieves the camping list for admins.
 *
 * @returns A promise containing the list of campings.
 * @throws An error if the API request fails.
 */
export function getAdminCampings() {
    return api<Camping[]>("/admin/campings");
}

/**
 * Retrieves the management details of a specific camping.
 *
 * @param campingId - The unique identifier of the camping.
 * @returns A promise containing the camping details.
 * @throws An error if the API request fails.
 */
export function getAdminCamping(
    campingId: string
) {
    return api<Camping>(
        `/admin/campings/${campingId}`
    );
}

/**
 * Creates a new camping.
 *
 * @param data - The validated camping form data.
 * @returns A promise containing the newly created camping.
 * @throws An error if the API request fails.
 */
export function createCamping(
    data: CampingFormData
) {
    return api<Camping>("/admin/campings", {
        method: "POST",
        body: createCampingFormData(data),
    });
}

/**
 * Updates an existing camping with an optional new logo.
 *
 * @param campingId - The unique identifier of the camping.
 * @param data - The validated camping form data.
 * @returns A promise containing the updated camping.
 * @throws An error if the API request fails.
 */
export function updateCamping(
    campingId: string,
    data: CampingFormData
) {
    return api<Camping>(
        `/admin/campings/${campingId}`,
        {
            method: "PUT",
            body: createCampingFormData(data),
        }
    );
}

/**
 * Deletes a camping.
 *
 * @param campingId - The unique identifier of the camping.
 * @returns A promise that resolves when deletion succeeds.
 * @throws An error if the API request fails.
 */
export function deleteCamping(
    campingId: string
) {
    return api<void>(
        `/admin/campings/${campingId}`,
        {
            method: "DELETE",
        }
    );
}