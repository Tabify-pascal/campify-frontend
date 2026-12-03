/**
 * @file AccountReservation.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-24
 */

/**
 * Represents the lifecycle status of a reservation.
 */
export type AccountReservationStatus = 
    | "PENDING"
    | "CONFIRMED"
    | "CANCELLED"
    | "COMPLETED"

/**
 * Represents the payment status of a reservation.
 */
export type PaymentStatus =
    | "UNPAID"
    | "PAID";

/**
 * Represents a reservation returned by the account API,
 * including guest details, stay information, camping spot
 * details and payment information.
 */
export type AccountReservation = {
    id: string;
    firstName: string;
    lastName: string;
    guests: number;
    arrivalDate: string;
    departureDate: string;
    notes: string | null;
    status: AccountReservationStatus;
    totalPrice: number;
    spot: {
        id: string;
        name: string;
        imageUrl: string;
    };
    paymentStatus: PaymentStatus;
}