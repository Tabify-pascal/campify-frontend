/**
 * @file CheckoutSummary.ts
 * @author Pascal Thomasse Mol
 * @since 2026-10-07
 */

/**
 * Represents the reservation summary returned by the checkout API.
 *
 * Includes customer details, stay information, reservation and
 * payment statuses, pricing and associated camping information.
 */
export type CheckoutSummary = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    guests: number;
    arrivalDate: string;
    departureDate: string;
    status:
        | "PENDING"
        | "CONFIRMED"
        | "CANCELLED"
        | "COMPLETED";
    paymentStatus:
        | "UNPAID"
        | "PAID";
    pricePerNight: number;
    totalPrice: number;
    spot: {
        id: string;
        name: string;
        camping: {
            id: string;
            name: string;
        };
    };
};