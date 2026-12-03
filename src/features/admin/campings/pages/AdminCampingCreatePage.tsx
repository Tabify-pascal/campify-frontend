/**
 * @file AdminCampingCreatePage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-09-09
 */

import { useNavigate } from "react-router-dom";

import PageHeader from "../../../../components/layout/PageHeader/PageHeader";
import MessageCard from "../../../../components/ui/MessageCard/MessageCard";

import CampingForm from "../components/CampingForm/CampingForm";
import { useCreateCamping } from "../mutations/useCreateCamping";

import type { CampingFormData } from "../schemas/campingSchema";

/**
 * Displays the management page for creating a new camping.
 */
export default function AdminCampingCreatePage() {
    const navigate = useNavigate();
    const createCampingMutation = useCreateCamping();

    /**
     * Submits the new camping data.
     *
     * @param data - The validated camping form data.
     */
    function handleSubmit(data: CampingFormData) {
        createCampingMutation.mutate(data, {
            onSuccess: () => {
                navigate("/admin/campings");
            },
        });
    }

    return (
        <>
            <PageHeader
                title="Nieuwe camping"
                description="Voeg een nieuwe camping toe."
            />

            {createCampingMutation.isError && (
                <MessageCard
                    title="Camping kon niet worden toegevoegd"
                    message="Controleer de ingevulde gegevens en probeer opnieuw."
                    linkTo="/admin/campings"
                    linkText="Terug naar overzicht"
                />
            )}

            <CampingForm
                onSubmit={handleSubmit}
                isSubmitting={createCampingMutation.isPending}
                submitLabel="Camping toevoegen"
            />
        </>
    );
}