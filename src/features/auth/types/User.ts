/**
 * @file User.ts
 * @author Pascal Thomasse Mol
 * @since 2026-08-28
 */

/**
 * Defines the supported user roles within Campify.
 */
export type UserRole =
    | "ADMIN"
    | "CUSTOMER"
    | "MANAGER";
    
/**
 * Represents a user account returned by the authentication API.
 */
export type User = {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;

    street: string | null;
    houseNumber: string | null;
    postalCode: string | null;
    city: string | null;
};

/**
 * Represents an authentication API response containing user data.
 */
export type AuthResponse = {
    user: User;
};