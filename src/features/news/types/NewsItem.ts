/**
 * @file NewsItem.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Represents a news article returned by the API.
 *
 * Shared between the public website and the management area.
 */
export type NewsItem = {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    imageUrl: string;
};