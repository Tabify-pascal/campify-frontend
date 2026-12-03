/**
 * @file queryKeys.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-14
 */

/**
 * Centralizes TanStack Query cache keys to ensure consistent
 * data fetching, cache updates and invalidation across the application.
 *
 * Keys are grouped by feature and access context.
 * Dynamic keys include identifiers or filters to distinguish cached data.
 */
export const queryKeys = {
    auth: {
        currentUser: ["auth", "currentUser"] as const,
    },

    // Keep management queries separate from public queries.
    admin: {
        dashboard: ["admin", "dashboard"] as const,

        messages: {
            all: ["admin", "messages"] as const,

            /**
             * @param messageId - The contact message identifier.
             * @returns The admin message detail query key.
             */
            detail: (messageId: string) =>
                ["admin", "messages", messageId] as const,
        },

        reservations: {
            all: ["admin", "reservations"] as const,

            /**
             * @param reservationId - The reservation identifier.
             * @returns The admin reservation detail query key.
             */
            detail: (reservationId: string) =>
                ["admin", "reservations", reservationId] as const,
        },

        faqs: {
            all: ["admin", "faqs"] as const,

            /**
             * @param faqId - The FAQ identifier.
             * @returns The admin FAQ detail query key.
             */
            detail: (faqId: string) =>
                ["admin", "faqs", faqId] as const,
        },

        news: {
            all: ["admin", "news"] as const,

            /**
             * @param newsId - The news item identifier.
             * @returns The admin news detail query key.
             */
            detail: (newsId: string) =>
                ["admin", "news", newsId] as const,
        },

        spots: {
            all: ["admin", "spots"] as const,

            /**
             * @param spotId - The camping spot identifier.
             * @returns The admin spot detail query key.
             */
            detail: (spotId: string) =>
                ["admin", "spots", spotId] as const,
        },

        campings: {
            all: ["admin", "campings"] as const,

            /**
             * @param campingId - The camping identifier.
             * @returns The admin camping detail query key.
             */
            detail: (campingId: string) =>
                ["admin", "campings", campingId] as const,
        },
    },

    news: {
        all: ["news"] as const,

        /**
         * @param newsId - The news item identifier.
         * @returns The public news detail query key.
         */
        detail: (newsId: string) =>
            ["news", newsId] as const,
    },

    faqs: {
        all: ["faqs"] as const,
    },

    spots: {
        all: ["spots"] as const,

        /**
         * Generates a query key for a filtered list of camping spots.
         *
         * @param params - Optional camping, date and guest filters.
         * @returns The spot list query key containing the applied filters.
         */
        list: (params?: {
            campingId?: string | null;
            arrivalDate?: string | null;
            departureDate?: string | null;
            guests?: string | null;
        }) => [
            "spots",
            "list",
            params ?? {},
        ] as const,

        /**
         * @param spotId - The camping spot identifier.
         * @returns The public spot detail query key.
         */
        detail: (spotId: string) =>
            ["spots", spotId] as const,

        /**
         * Generates a query key for spot availability within a date range.
         *
         * @param spotId - The camping spot identifier, if available.
         * @param startDate - The start of the requested date range.
         * @param endDate - The end of the requested date range.
         * @returns The spot availability query key.
         */
        availability: (
            spotId: string | undefined,
            startDate: string,
            endDate: string,
        ) => [
            "spots",
            spotId,
            "availability",
            startDate,
            endDate,
        ] as const,
    },

    campings: {
        all: ["campings"] as const,

        /**
         * @param campingId - The camping identifier.
         * @returns The public camping detail query key.
         */
        detail: (campingId: string) =>
            ["campings", campingId] as const,
    },

    account: {
        reservations: ["account", "reservations"] as const,
    },

    reservations: {
        /**
         * @param reservationId - The reservation identifier.
         * @returns The reservation checkout query key.
         */
        checkout: (reservationId: string) =>
            ["reservations", reservationId, "checkout"] as const,
    },
} as const;