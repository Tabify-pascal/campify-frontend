/**
 * @file formatDate.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Formats a date string as a human-readable date
 * using Dutch locale conventions.
 *
 * @param date - The date string to format.
 * @returns The localized date string.
 * @throws A RangeError if the supplied date is invalid.
 */
export function formatDate(date: string){
    return new Intl.DateTimeFormat("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(date));
}