/**
 * @file dateUtils.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Formats a Date object as a YYYY-MM-DD string
 * using its local calendar date.
 *
 * @param date - The date to format.
 * @returns The formatted date string.
 */
export function formatDateString(date: Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2, "0"
    )}-${String(date.getDate()).padStart(2, "0")}`;
}

/**
 * Constructs a YYYY-MM-DD date string from individual date components.
 *
 * @param year - The calendar year.
 * @param month - The calendar month, from 1 to 12.
 * @param day - The day of the month.
 * @returns The formatted date string.
 */
export function formatDate(year: number, month: number, day: number){
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * Retrieves the current local calendar date.
 *
 * @returns Today's date in YYYY-MM-DD format.
 */
export function getTodayString(){
    return formatDateString(new Date());
}

/**
 * Determines whether a date precedes the current local calendar date.
 *
 * @param date - The date to compare in YYYY-MM-DD format.
 * @returns Whether the specified date is before today.
 */
export function isBeforeToday(date: string) {
    // YYYY-MM-DD strings can be compared chronologically.
    return date < getTodayString();
}

/**
 * Formats a calendar month and year using Dutch locale conventions.
 *
 * @param year - The calendar year.
 * @param month - The calendar month, from 1 to 12.
 * @returns The localized month and year label.
 */
export function getMonthName(year: number, month : number){
    return new Intl.DateTimeFormat("nl-NL", {
        month: "long",
        year: "numeric",
    }).format(new Date(year, month - 1));
}

/**
 * Calculates the first and last calendar dates of a specified month.
 *
 * @param year - The calendar year.
 * @param month - The calendar month, from 1 to 12.
 * @returns The inclusive start and end dates in YYYY-MM-DD format.
 */
export function getMonthRange(year: number, month: number) {
    const start = new Date(year, month -1 ,1);

    // Day zero of the following month represents the last day of this month.
    const end = new Date(year, month, 0);

    return {
        startDate: formatDateString(start),
        endDate: formatDateString(end),
    };
}

/**
 * Generates the dates within a specified stay period.
 *
 * Includes the start date and excludes the end date to reflect
 * the nights occupied by a camping reservation.
 *
 * @param startDate - The inclusive start date in YYYY-MM-DD format.
 * @param endDate - The exclusive end date in YYYY-MM-DD format.
 * @returns An array of date strings in YYYY-MM-DD format.
 */
export function getDatesBetween(startDate: string, endDate: string){
    const dates: string[] = [];

    const currentDate = new Date(startDate);
    const lastDate = new Date(endDate);

    // Exclude the departure date because it is not an occupied night.
    while (currentDate < lastDate) {
        dates.push(formatDateString(currentDate));
        currentDate.setDate(currentDate.getDate() + 1);
    }

    return dates;
}

/**
 * Determines whether a stay period contains any unavailable dates.
 *
 * Includes the arrival date but excludes the departure date
 * when checking availability.
 *
 * @param startDate - The inclusive arrival date in YYYY-MM-DD format.
 * @param endDate - The exclusive departure date in YYYY-MM-DD format.
 * @param unavailableDates - The dates marked as unavailable.
 * @returns Whether at least one date in the stay period is unavailable.
 */
export function rangeContainsUnavailableDate(
    startDate: string,
    endDate: string,
    unavailableDates: string[]
) { 
    // Use a set for efficient unavailable date lookups.
    const unavailableSet = new Set(unavailableDates);

    return getDatesBetween(startDate, endDate).some((date) =>
        unavailableSet.has(date)
    );
}