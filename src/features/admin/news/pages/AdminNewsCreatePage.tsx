/**
 * @file AdminNewsCreatePage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-16
 */

import { useNavigate } from "react-router-dom";

import PageHeader from "../../../../components/layout/PageHeader/PageHeader";
import MessageCard from "../../../../components/ui/MessageCard/MessageCard";

import NewsForm from "../components/NewsForm/NewsForm";
import { useCreateNews } from "../mutations/useCreateNews";
import type { NewsFormData } from "../schemas/newsSchema";

/**
 * Displays the management page for creating a new news item,
 * including form submission and error feedback.
 *
 * Requires an image to be selected before submitting a creation request.
 */
export default function AdminNewsCreatePage() {
    const navigate = useNavigate();
    const createNewsMutation = useCreateNews();

    /**
     * Submits the new news item and redirects to the news overview
     * after successful creation.
     *
     * @param data - The validated news form data.
     */
    function handleSubmit(data: NewsFormData) {
        // Prevent creation without an image while keeping image uploads optional for edits.
        if (!data.image?.[0]) {
            return;
        }
        createNewsMutation.mutate(data, {
            onSuccess: () => {
                navigate("/admin/news");
            },
        });
    }

    return (
        <>
            <PageHeader
                title="Creëer een nieuws item"
                description="Maak een nieuws item aan."
            />
            {createNewsMutation.isError && (
                <MessageCard
                    title="Nieuws Item"
                    message="Controleer de ingevulde gegevens en probeer opnieuw."
                    linkTo="/admin/news"
                    linkText="Terug naar overzicht"
                />
            )}
            <NewsForm
                onSubmit={handleSubmit}
                isSubmitting={createNewsMutation.isPending}
                submitLabel="Nieuws item toevoegen"
                requireImage
            />
        </>
    )

}

