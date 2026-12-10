/**
 * @file ReservationPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "../../../components/ui/Button/Button";
import FormField from "../../../components/ui/Forms/FormField/FormField";
import FormRow from "../../../components/ui/Forms/FormRow/FormRow";

import ReservationStart from "../components/ReservationStart/ReservationStart";

import { useCurrentUser } from "../../auth/queries/useCurrentUser";
import { useSpot } from "../../spots/queries/useSpot";
import { useCreateReservation } from "../mutations/useCreateReservation";

import {
    reservationSchema,
    type ReservationFormData,
    type ReservationFormInput,
} from "../schemas/reservationSchema";

import styles from "./ReservationPage.module.css";

/**
 * Displays the reservation form for a selected camping spot.
 * 
 * Redirects to checkout after successful reservation creation.
 * Displays the reservation starting component when no spot is loaded.
 */
export default function ReservationPage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const spotId =
        searchParams.get("spotId") ?? undefined;

    const arrivalDate =
        searchParams.get("arrivalDate") ?? "";

    const departureDate =
        searchParams.get("departureDate") ?? "";

    const { data: spot } = useSpot(spotId);
    const { data: auth } = useCurrentUser();

    const createReservationMutation =
        useCreateReservation();

    const prefilledCustomerId = useRef<string | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, dirtyFields },
    } = useForm<
        ReservationFormInput,
        unknown,
        ReservationFormData
    >({
        resolver: zodResolver(reservationSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            phone: "",
            street: "",
            houseNumber: "",
            postalCode: "",
            city: "",
            guests: 2,
            arrivalDate,
            departureDate,
            notes: "",
        },
    });

    const customer =
        auth?.user?.role === "CUSTOMER"
            ? auth.user
            : undefined;

    // Populate customer details once without overwriting manually edited fields.
    useEffect(() => {
        if (
            !customer ||
            prefilledCustomerId.current === customer.id
        ) {
            return;
        }

        prefilledCustomerId.current = customer.id;

        if (!dirtyFields.firstName) {
            setValue("firstName", customer.firstName);
        }

        if (!dirtyFields.lastName) {
            setValue("lastName", customer.lastName);
        }

        setValue("email", customer.email);

        if (!dirtyFields.street) {
            setValue("street", customer.street ?? "");
        }

        if (!dirtyFields.houseNumber) {
            setValue("houseNumber", customer.houseNumber ?? "");
        }

        if (!dirtyFields.postalCode) {
            setValue("postalCode", customer.postalCode ?? "");
        }

        if (!dirtyFields.city) {
            setValue("city", customer.city ?? "");
        }
    }, [customer, setValue, dirtyFields]);

    /**
     * Creates a reservation for the selected camping spot.
     *
     * @param data - The validated reservation form data.
     */
    function onSubmit(
        data: ReservationFormData
    ) {
        if (!spotId) {
            return;
        }

        createReservationMutation.mutate(
            {
                spotId,
                ...data,
            },
            {
                onSuccess: (response) => {
                    navigate(
                        `/checkout/${response.reservation.id}`
                    );
                },
            }
        );
    }

    // Display the booking search when no camping spot has been loaded.
    if (!spot) {
        return <ReservationStart />;
    }

    return (
        <section className={styles.page}>
            <div className={styles.summary}>
                <span className={styles.badge}>
                    Je gekozen plek
                </span>

                <h1>{spot.name}</h1>

                <p>{spot.description}</p>

                <div className={styles.meta}>
                    <span>
                        👥 Max. {spot.capacity} personen
                    </span>

                    <span>
                        € {spot.pricePerNight}/nacht
                    </span>

                    <span>
                        {spot.size}m²
                    </span>
                </div>
            </div>

            <form
                className={styles.form}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
            >
                <h2>Reserveringsgegevens</h2>

                <FormRow>
                    <FormField
                        label="Voornaam"
                        htmlFor="firstName"
                        error={
                            errors.firstName?.message
                        }
                    >
                        <input
                            id="firstName"
                            {...register("firstName")}
                        />
                    </FormField>

                    <FormField
                        label="Achternaam"
                        htmlFor="lastName"
                        error={
                            errors.lastName?.message
                        }
                    >
                        <input
                            id="lastName"
                            {...register("lastName")}
                        />
                    </FormField>
                </FormRow>

                <FormField
                    label="E-mail"
                    htmlFor="email"
                    error={errors.email?.message}
                >
                    {/* Keep the authenticated customer's email address read-only. */}
                    <input
                        id="email"
                        type="email"
                        readOnly={Boolean(customer)}
                        {...register("email")}
                    />
                </FormField>

                <FormField
                    label="Telefoon"
                    htmlFor="phone"
                    error={errors.phone?.message}
                >
                    <input
                        id="phone"
                        type="tel"
                        {...register("phone")}
                    />
                </FormField>

                <FormRow>
                    <FormField
                        label="Straat"
                        htmlFor="street"
                        error={errors.street?.message}
                    >
                        <input
                            id="street"
                            autoComplete="address-line1"
                            {...register("street")}
                        />
                    </FormField>

                    <FormField
                        label="Huisnummer"
                        htmlFor="houseNumber"
                        error={errors.houseNumber?.message}
                    >
                        <input
                            id="houseNumber"
                            type="text"
                            {...register("houseNumber")}
                        />
                    </FormField>
                </FormRow>

                <FormRow>
                    <FormField
                        label="Postcode"
                        htmlFor="postalCode"
                        error={errors.postalCode?.message}
                    >
                        <input
                            id="postalCode"
                            autoComplete="postal-code"
                            {...register("postalCode")}
                        />
                    </FormField>

                    <FormField
                        label="Woonplaats"
                        htmlFor="city"
                        error={errors.city?.message}
                    >
                        <input
                            id="city"
                            autoComplete="address-level2"
                            {...register("city")}
                        />
                    </FormField>
                </FormRow>

                <FormRow>
                    <FormField
                        label="Aankomst"
                        htmlFor="arrivalDate"
                        error={
                            errors.arrivalDate?.message
                        }
                    >
                        <input
                            id="arrivalDate"
                            type="date"
                            readOnly={Boolean(arrivalDate)}
                            {...register(
                                "arrivalDate"
                            )}
                        />
                    </FormField>

                    <FormField
                        label="Vertrek"
                        htmlFor="departureDate"
                        error={
                            errors.departureDate
                                ?.message
                        }
                    >
                        <input
                            id="departureDate"
                            type="date"
                            readOnly={Boolean(
                                departureDate
                            )}
                            {...register(
                                "departureDate"
                            )}
                        />
                    </FormField>
                </FormRow>

                <FormField
                    label="Aantal personen"
                    htmlFor="guests"
                    error={errors.guests?.message}
                >
                    <select
                        id="guests"
                        {...register("guests")}
                    >
                        {Array.from(
                            {
                                length:
                                    spot.capacity,
                            },
                            (_, index) =>
                                index + 1
                        ).map(
                            (guestCount) => (
                                <option
                                    key={
                                        guestCount
                                    }
                                    value={
                                        guestCount
                                    }
                                >
                                    {guestCount}{" "}
                                    {guestCount ===
                                        1
                                        ? "persoon"
                                        : "personen"}
                                </option>
                            )
                        )}
                    </select>
                </FormField>

                <FormField
                    label="Opmerkingen"
                    htmlFor="notes"
                >
                    <textarea
                        id="notes"
                        rows={4}
                        {...register("notes")}
                    />
                </FormField>

                {createReservationMutation.isError && (
                    <p
                        className={
                            styles.error
                        }
                    >
                        Reservering kon niet
                        worden geplaatst.
                        Controleer je gegevens
                        of kies andere datums.
                    </p>
                )}

                <Button
                    as="button"
                    type="submit"
                    disabled={
                        createReservationMutation.isPending
                    }
                >
                    {createReservationMutation.isPending
                        ? "Bezig met plaatsen..."
                        : "Reservering plaatsen"}
                </Button>
            </form>
        </section>
    );
}