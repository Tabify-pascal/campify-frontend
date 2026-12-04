/**
 * @file FaqPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import PageHeader from "../../../components/layout/PageHeader/PageHeader";
import { useFaqItems } from "../queries/useFaqs";
import FaqAccordion from "../components/FaqAccordion/FaqAccordion";
import MessageCard from "../../../components/ui/MessageCard/MessageCard";

import { usePagination } from "../../../hooks/usePagination";
import Pagination from "../../../components/ui/Pagination/Pagination";
import LoadingState from "../../../components/ui/LoadingState/LoadingState";

/**
 * Displays a paginated overview of frequently asked questions.
 *
 * Handles loading and retrieval errors.
 */
export default function FaqPage(){
    const { 
        data: faqItems = [],
        isLoading,
        error,
    } = useFaqItems();

    const { currentPage, totalPages, paginatedItems, goToPage } = usePagination({ items: faqItems, itemsPerPage: 5 });

    if(isLoading){
        return <LoadingState/>;
    }

    if (error) {
        return <MessageCard
            title="Er ging iets mis"
            message="De veelgestelde vragen konden niet worden geladen."
            linkTo="/"
            linkText="Terug naar home"
        />
    }

    return(
        <>
        <PageHeader
            title="Veelgestelde vragen"
            description="Vind snel antwoord op de meest gestelde vragen over reserveren en kamperen."
        />
        <FaqAccordion items={paginatedItems} />
        <div>
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
            />
        </div>
        </>
    );
}
