/**
 * @file SpotDetailPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link, useParams, useSearchParams } from "react-router-dom";
import Button from "../../../components/ui/Button/Button";
import { useSpot } from "../queries/useSpot";
import MessageCard from "../../../components/ui/MessageCard/MessageCard";
import { useSpotAvailability } from "../queries/useSpotAvailability";

import AvailabilityCalendar from "../components/AvailabilityCalendar/AvailabilityCalendar";
import { getMonthRange, rangeContainsUnavailableDate } from "../../../utils/dateUtils";
import { getImageUrl } from "../../../utils/getImageUrl";

import styles from "./SpotDetailPage.module.css";
import { useState } from "react";
import LoadingState from "../../../components/ui/LoadingState/LoadingState";

/**
 * Displays detailed information about a camping spot.
 *
 * Manages calendar navigation and stay date selection,
 * initializes dates from booking search parameters and
 * provides navigation to the reservation form.
 *
 * Handles loading and retrieval errors for camping spot details.
 */
export default function SpotDetailPage() {
    const [searchParams] = useSearchParams();
    const { spotId } = useParams();
    const { data: spot, isLoading, error } = useSpot(spotId);

    // Restore stay dates supplied by the preceding booking search.
    const initialArrivalDate = searchParams.get("arrivalDate");
    const initialDepartureDate = searchParams.get("departureDate");

    const [arrivalDate, setArrivalDate] = useState<string | null>(initialArrivalDate);
    const [departureDate, setDepartureDate] = useState<string | null>(initialDepartureDate);

    // Initially display the requested arrival month or the current month
    const [currentMonth, setCurrentMonth] = useState(() => {
        if (initialArrivalDate) {
            const date = new Date(initialArrivalDate);

            return {
                year: date.getFullYear(),
                month: date.getMonth() + 1,
            };
        }

        const today = new Date();

        return {
            year: today.getFullYear(),
            month: today.getMonth() + 1,
        };
    });

    /**
     * Updates the selected stay period based on a calendar date selection.
     *
     * Starts a new selection when no arrival date exists, a complete
     * period has already been selected or the selected date precedes
     * the current arrival date.
     *
     * Restarts the selection when the proposed period contains
     * an unavailable date in the currently loaded availability data.
     *
     * @param date - The selected date in YYYY-MM-DD format.
     */
    function selectDate(date: string) {
        if (!arrivalDate || departureDate || date < arrivalDate) {
            setArrivalDate(date);
            setDepartureDate(null);
            return;
        }
         // Reject ranges containing unavailable dates in the loaded calendar data.
        if (
            availability &&
            rangeContainsUnavailableDate(
                arrivalDate,
                date,
                availability.unavailableDates
            )
        ) {
            setArrivalDate(date);
            setDepartureDate(null);
            return;
        }

        setDepartureDate(date);
    }

    const { startDate, endDate } = getMonthRange(
        currentMonth.year,
        currentMonth.month
    );

    const { data: availability } = useSpotAvailability(
        spotId,
        startDate,
        endDate
    );


    if (isLoading) return <LoadingState />;

    if (error || !spot) {
        return (
            <MessageCard
                title="Plek niet gevonden"
                message="Deze campingplaats bestaat niet."
                linkTo="/plaatsen"
                linkText="Terug naar plaatsen"
            />
        );
    }

    /**
     * Navigates to the previous calendar month.
     */
    function previousMonth() {
        setCurrentMonth((current) => {
            if (current.month === 1) {
                return {
                    year: current.year - 1,
                    month: 12,
                };
            }

            return {
                ...current,
                month: current.month - 1,
            };
        });
    }

    /**
     * Navigates to the next calendar month.
     */
    function nextMonth() {
        setCurrentMonth((current) => {
            if (current.month === 12) {
                return {
                    year: current.year + 1,
                    month: 1,
                };
            }

            return {
                ...current,
                month: current.month + 1,
            };
        });
    }

    /**
     * Determines whether the specified month is the current calendar month.
     *
     * Used to disable backward navigation when displaying the current month.
     *
     * @param year - The calendar year to compare.
     * @param month - The calendar month to compare, from 1 to 12.
     * @returns Whether the specified year and month match the current date.
     */
    function isCurrentMonth(year: number, month: number) {
        const today = new Date();

        return (
            year === today.getFullYear() &&
            month === today.getMonth() + 1
        );
    }

    return (
        <section className={styles.detail}>
            <div className={styles.image}>
                <img
                    src={getImageUrl(spot.imageUrl)}
                    alt={spot.name}
                />
            </div>

            <div className={styles.content}>
                <Link
                    to={`/campings/${spot.camping.id}`}
                    className={styles.camping}
                >
                    {spot.camping.logoUrl && (
                        <img
                            src={getImageUrl(spot.camping.logoUrl)}
                            alt=""
                            className={styles.campingLogo}
                        />
                    )}

                    <div className={styles.campingInfo}>
                        <strong>{spot.camping.name}</strong>
                    </div>

                    <span
                        className={styles.campingArrow}
                        aria-hidden="true"
                    >
                        →
                    </span>
                </Link>
                <h1>{spot.name}</h1>

                <p>{spot.description}</p>

                <div className={styles.meta}>
                    <div>
                        <strong>{spot.capacity}</strong>
                        <span>personen</span>
                    </div>

                    <div>
                        <strong>€ {spot.pricePerNight}</strong>
                        <span>per nacht</span>
                    </div>

                    <div>
                        <strong>{spot.size}m²</strong>
                        <span>oppervlakte</span>
                    </div>
                </div>

                <div className={styles.facilities}>
                    <h2>Voorzienigen</h2>
                    <ul>
                        <li>{spot.electricity ? "✓ Elektriciteit aanwezig" : "× Geen elektriciteit"}</li>
                        <li>{spot.waterConnection ? "✓ Wateraansluiting" : "× Geen wateraansluiting"}</li>

                        {spot.features.map((feature) => (
                            <li key={feature.id}>✓ {feature.name}</li>
                        ))}
                    </ul>
                </div>


            </div>
            <div className={styles.calender}>
                {availability && (
                    <AvailabilityCalendar
                        year={currentMonth.year}
                        month={currentMonth.month}
                        unavailableDates={availability?.unavailableDates ?? []}
                        arrivalDate={arrivalDate}
                        departureDate={departureDate}
                        onSelectDate={selectDate}
                        onPreviousMonth={previousMonth}
                        onNextMonth={nextMonth}
                        isPreviousMonthDisabled={isCurrentMonth(
                            currentMonth.year,
                            currentMonth.month
                        )}
                    />
                )}

                {/* Only offer reservation navigation once both stay dates are selected. */}
                {arrivalDate && departureDate ? (
                    <Button
                        to={`/reserveren?spotId=${spot.id}&arrivalDate=${arrivalDate}&departureDate=${departureDate}`}
                    >
                        Reserveer deze periode
                    </Button>
                ) : (
                    <p className={styles.hint}>Kies eerst een aankomst- en vertrekdatum.</p>
                )}

            </div>

        </section>
    );
}