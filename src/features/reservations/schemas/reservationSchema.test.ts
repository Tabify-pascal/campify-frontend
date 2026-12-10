/**
 * @file reservationSchema.test.ts
 * @author Pascal Thomasse Mol
 * @since 2026-11-27
 */

import { describe, it, expect } from "@jest/globals";
import { reservationSchema } from "./reservationSchema";

const validReservation = {
    firstName: "John",
    lastName: "Doe",
    email: "john@example.com",
    phone: "0612345678",
    street: "Bosweg",
    houseNumber: "12A",
    postalCode: "1234 AB",
    city: "Den Bosch",
    guests: 2,
    arrivalDate: "2027-07-10",
    departureDate: "2027-07-15",
    notes: "Near the lake, please.",
};

describe("reservationSchema", () => {
    it("accepts a valid reservation", () => {
        expect(
            reservationSchema.safeParse(validReservation).success
        ).toBe(true);
    });

    it.each([
        ["firstName", ""],
        ["lastName", ""],
        ["email", "invalid-email"],
        ["phone", "1234567"],
        ["guests", 0],
        ["guests", 9],
        ["arrivalDate", ""],
        ["departureDate", ""],
        ["street", ""],
        ["street", "   "],
        ["houseNumber", ""],
        ["houseNumber", "   "],
        ["postalCode", ""],
        ["postalCode", "   "],
        ["city", ""],
        ["city", "   "],
    ])("rejects an invalid %s value (%s)", (field, value) => {
        const result = reservationSchema.safeParse({
            ...validReservation,
            [field]: value,
        });

        expect(result.success).toBe(false);
    });

    it.each([
        "street",
        "houseNumber",
        "postalCode",
        "city",
    ])("rejects a missing %s field", (field) => {
        const result = reservationSchema.safeParse({
            ...validReservation,
            [field]: undefined,
        });

        expect(result.success).toBe(false);
    });

    it("trims whitespace from address fields", () => {
        const result = reservationSchema.parse({
            ...validReservation,
            street: " Bosweg ",
            houseNumber: " 12A ",
            postalCode: " 1234 AB ",
            city: " Den Bosch ",
        });

        expect(result).toEqual(validReservation);
    });

    it("accepts a house number with a suffix", () => {
        const result = reservationSchema.parse({
            ...validReservation,
            houseNumber: "42B",
        });

        expect(result.houseNumber).toBe("42B");
    });

    it.each([1, 8])("accepts %i guests", (guests) => {
        expect(
            reservationSchema.safeParse({
                ...validReservation,
                guests,
            }).success
        ).toBe(true);
    });

    it("converts the guest count from a string to a number", () => {
        const result = reservationSchema.parse({
            ...validReservation,
            guests: "4",
        });

        expect(result.guests).toBe(4);
    });

    it("accepts a reservation without notes", () => {
        expect(
            reservationSchema.safeParse({
                ...validReservation,
                notes: undefined,
            }).success
        ).toBe(true);
    });
});