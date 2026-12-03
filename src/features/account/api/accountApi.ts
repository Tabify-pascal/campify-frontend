/**
 * @file accountApi.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-24
 */

import { api } from "../../../api/client";

import type { AccountReservation } from "../types/AccountReservation";

/**
 * Retrieves the reservations associated with the authenticated account.
 *
 * @returns A promise containing the account reservations.
 * @throws An error if the API request fails.
 */
export function getAccountReservations() {
    return api<AccountReservation[]>(
        "/account/reservations"
    );
}