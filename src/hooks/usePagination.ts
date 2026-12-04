/**
 * @file usePagination.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-22
 */

import { useMemo, useState } from "react";

/**
 * Defines the configuration options for client-side pagination.
 *
 * @typeParam T - The type of item being paginated.
 */
type UsePaginationOptions<T> = {
    items: T[];
    itemsPerPage?: number;
};

/**
 * Provides reusable client-side pagination for a collection of items.
 *
 * Manages the current page, calculates the total number of pages,
 * returns the items for the selected page and provides navigation
 * actions while keeping the current page within valid boundaries.
 *
 * @typeParam T - The type of item being paginated.
 * @param options - The pagination configuration.
 * @param options.items - The collection of items to paginate.
 * @param options.itemsPerPage - The number of items per page. Defaults to 5.
 * @returns The pagination state, current page items, navigation actions,
 * navigation availability and slice boundaries.
 */
export function usePagination<T>({
    items,
    itemsPerPage = 5,
}: UsePaginationOptions<T>) {
    const [currentPage, setCurrentPage] = useState(1);

    // Maintain at least one page, even when the collection is empty.
    const totalPages = Math.max(
        1, Math.ceil(items.length / itemsPerPage)
    );

    // Keep the current page valid when the number of pages decreases.
    if (currentPage > totalPages) {
        setCurrentPage(totalPages);
    }

    const startIndex = (currentPage - 1) * itemsPerPage;

    // Limit the slice boundary to the number of available items.
    const endIndex = Math.min(
        startIndex + itemsPerPage,
        items.length
    );

    // Recalculate the page items.
    const paginatedItems = useMemo(() => {
        return items.slice(startIndex, endIndex);
    }, [items, startIndex, endIndex]);

    /**
     * Navigates to the requested page.
     *
     * @param page - The requested page number.
     */
    function goToPage(page: number) {
        const safePage = Math.min(
            Math.max(page, 1),
            totalPages
        );

        setCurrentPage(safePage);
    }

    /**
     * Navigates to the next page.
     */
    function nextPage() {
        goToPage(currentPage + 1);
    }

    /**
     * Navigates to the previous page.
     */
    function previousPage() {
        goToPage(currentPage - 1);
    }

    return {
        currentPage,
        totalPages,
        paginatedItems,
        goToPage,
        nextPage,
        previousPage,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
        startIndex,
        endIndex,
    };
}