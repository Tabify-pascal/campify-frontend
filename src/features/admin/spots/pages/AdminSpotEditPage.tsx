/**
 * @file AdminSpotEditPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-13
 */

import { useNavigate, useParams } from "react-router-dom";

import PageHeader from "../../../../components/layout/PageHeader/PageHeader";
import MessageCard from "../../../../components/ui/MessageCard/MessageCard";

import { useAdminSpot } from "../queries/useAdminSpot";
import SpotForm from "../components/SpotForm/SpotForm";
import { useUpdateSpot } from "../mutations/useUpdateSpot";

import type { SpotFormData } from "../schemas/spotSchema";
import { getImageUrl } from "../../../../utils/getImageUrl";
import LoadingState from "../../../../components/ui/LoadingState/LoadingState";
import { useAdminCampings } from "../../campings/queries/useAdminCampings";

/**
 * Displays the management page for editing an existing camping spot.
 *
 * Handles loading, camping spot retrieval errors and update feedback.
 */
export default function AdminSpotEditPage() {
    const { spotId } = useParams();
    const navigate = useNavigate();

    const {
        data: spot,
        isLoading,
        error,
    } = useAdminSpot(spotId);

    const updateSpotMutation = useUpdateSpot();

    const {
        data: campings = [],
        isLoading: isCampingsLoading,
    } = useAdminCampings();

    // Wait for both the camping spot details and the available campings.
    if (isLoading || isCampingsLoading) {
        return <LoadingState />;
    }

    if (error || !spot || !spotId) {
        return (
            <MessageCard
                title="Campingplaats niet gevonden"
                message="Deze campingplaats bestaat niet of kon niet worden geladen."
                linkTo="/admin/spots"
                linkText="Terug naar overzicht"
            />
        );
    }

    /**
     * Submits the updated camping spot data.
     *
     * @param data - The validated camping spot form data.
     */
    function handleSubmit(data: SpotFormData) {
        updateSpotMutation.mutate(
            {
                id: spotId!,
                data,
            },
            {
                onSuccess: () => {
                    navigate("/admin/spots");
                },
            }
        );
    }

    return (
        <>
            <PageHeader
                title={`Bewerk ${spot.name}`}
                description="Pas de gegevens van deze campingplaats aan"
            />

            {updateSpotMutation.isError && (
                <MessageCard
                    title="Wijzigingen konden niet worden opgeslagen"
                    message="Controleer de ingevulde gegevens en probeer opnieuw."
                    linkTo="/admin/spots"
                    linkText="Terug naar overzicht"
                />
            )}
            <SpotForm
                campings={campings}
                defaultValues={{
                    campingId: spot.campingId,
                    name: spot.name,
                    description: spot.description,
                    capacity: spot.capacity,
                    pricePerNight: spot.pricePerNight,
                    size: spot.size,
                    electricity: spot.electricity,
                    waterConnection: spot.waterConnection,
                    features: spot.features.map((feature) => ({
                        name: feature.name,
                    })),
                }}
                currentImageUrl={getImageUrl(spot.imageUrl)}
                onSubmit={handleSubmit}
                isSubmitting={updateSpotMutation.isPending}
                submitLabel="Wijzigingen opslaan"
            />
        </>
    )
}