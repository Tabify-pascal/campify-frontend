/**
 * @file FaqItem.ts
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

/**
 * Represents a frequently asked question and its corresponding answer.
 *
 * Shared between the public website and the management area.
 */
export type FaqItem = {
    id: string;
    question: string;
    answer: string;
};