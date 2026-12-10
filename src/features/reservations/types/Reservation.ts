/**
 * @file Reservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-10-07
 */

import type { PaymentStatus } from "./PaymentStatus";
import type { ReservationStatus } from "./ReservationStatus";

/**
 * Represents a reservation returned by the API, including
 * customer details, address information, stay information,
 * optional notes, reservation status, payment status and total price.
 *
 * Provides the base reservation model for related reservation types.
 */
export type Reservation = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;

    street: string | null;
    houseNumber: string | null;
    postalCode: string | null;
    city: string | null;

    guests: number;
    arrivalDate: string;
    departureDate: string;
    notes: string | null;
    status: ReservationStatus;
    paymentStatus: PaymentStatus;
    totalPrice: number;
};