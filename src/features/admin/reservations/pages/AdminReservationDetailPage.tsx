/**
 * @file AdminReservationDetailPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-04
 */

import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import PageHeader from "../../../../components/layout/PageHeader/PageHeader";
import MessageCard from "../../../../components/ui/MessageCard/MessageCard";
import DeleteModal from "../../../../components/ui/DeleteModal/DeleteModal";
import Button from "../../../../components/ui/Button/Button";
import { formatDate } from "../../../../utils/formatDate"

import { useAdminReservation } from "../queries/useAdminReservation";
import { useUpdateReservationStatus } from "../mutations/useUpdateReservationStatus";
import { useDeleteReservation } from "../mutations/useDeleteReservation";

import type { ReservationStatusFormData } from "../schemas/reservationStatusSchema";
import styles from "./AdminReservationDetailPage.module.css";
import AdminDangerSection from "../../components/AdminDangerSection/AdminDangerSection";
import AdminDetailSection from "../../components/AdminDetailSection/AdminDetailSection";
import AdminStatusForm from "../../components/AdminStatusForm/AdminStatusForm";
import LoadingState from "../../../../components/ui/LoadingState/LoadingState";

/**
 * Displays the details of a reservation, including guest information,
 * address details, booking source, stay details and payment information.
 *
 * Provides options for updating the reservation status,
 * printing reservation details and deleting the reservation.
 *
 * Handles loading, retrieval errors, status update feedback
 * and deletion confirmation.
 */
export default function AdminReservationDetailPage() {
    const { reservationId } = useParams();
    const navigate = useNavigate();

    const {
        data: reservation,
        isLoading,
        error,
    } = useAdminReservation(reservationId!);

    const updateStatusMutation = useUpdateReservationStatus();
    const deleteReservationMutation = useDeleteReservation();

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    if (isLoading) {
        return <LoadingState />;
    }

    if (error || !reservation || !reservationId) {
        return (
            <MessageCard
                title="Reservering niet gevonden"
                message="Deze reservering bestaat niet of kon niet worden geladen."
                linkTo="/admin/reservations"
                linkText="Terug naar overzicht"
            />
        );
    }

    const currentReservationId = reservationId;

    // Combine available address fields while supporting legacy
    // reservations and external bookings without address information.
    const addressLine = [
        reservation.street,
        reservation.houseNumber,
    ]
        .filter(Boolean)
        .join(" ");

    const cityLine = [
        reservation.postalCode,
        reservation.city,
    ]
        .filter(Boolean)
        .join(" ");

    const address = [
        addressLine,
        cityLine,
    ]
        .filter(Boolean)
        .join("\n");

    /**
     * Submits a status update for the current reservation.
     *
     * @param data - The submitted reservation status data.
     */
    function handleStatusSubmit(
        data: ReservationStatusFormData,
    ) {
        updateStatusMutation.mutate({
            reservationId: currentReservationId,
            status: data.status,
        });
    }

    /**
     * Deletes the current reservation and redirects to the
     * reservation overview after successful deletion.
     */
    function handleDelete() {
        deleteReservationMutation.mutate(currentReservationId, {
            onSuccess: () => {
                navigate("/admin/reservations", {
                    // Replace the current history entry to avoid returning to the deleted reservation.
                    replace: true,
                });
            },
        });
    }

    return (
        // Mark the reservation container for print-specific styling.
        <div className={styles.page} data-print-reservation>
            <div className={styles.pageActions}>
                <Link
                    to="/admin/reservations"
                    className={styles.backLink}
                >
                    ← Terug naar reserveringen
                </Link>

                <Button
                    as="button"
                    type="button"
                    onClick={() => window.print()}
                >
                    Reservering printen
                </Button>
            </div>

            <PageHeader
                title={`Reservering van ${reservation.firstName} ${reservation.lastName}`}
                description={`Campingplaats: ${reservation.spot.name}`}
            />

            {updateStatusMutation.isError && (
                <MessageCard
                    title="Status kan niet worden bijgewerkt"
                    message="Probeer het later opnieuw."
                    linkTo="/admin/reservations"
                    linkText="Terug naar overzicht"
                />
            )}

            <div className={styles.content}>
                <AdminDetailSection
                    title="Reserveringsgegevens"
                    items={[
                        {
                            label: "Reserveringsnummer",
                            value: reservation.id,
                        },
                        {
                            label: "Naam",
                            value: `${reservation.firstName} ${reservation.lastName}`,
                        },
                        {
                            label: "Kampeerplaats",
                            value: reservation.spot.name,
                        },
                        {
                            label: "Bron",
                            value:
                                reservation.source === "BLOOKERS"
                                    ? "Blookers"
                                    : "Campify",
                        },

                        // Display the external reservation identifier only when available.
                        ...(reservation.externalReservationId
                            ? [
                                {
                                    label: "Extern reserveringsnummer",
                                    value: reservation.externalReservationId,
                                },
                            ]
                            : []),

                        {
                            label: "E-mail",
                            value: (
                                <a href={`mailto:${reservation.email}`}>
                                    {reservation.email}
                                </a>
                            ),
                        },
                        {
                            label: "Telefoonnummer",
                            value: reservation.phone,
                        },
                        {
                            label: "Adres",
                            value: address || "Geen adresgegevens beschikbaar",
                            preserveWhitespace: true,
                            fullWidth: true,
                        },
                        {
                            label: "Aankomst",
                            value: formatDate(reservation.arrivalDate),
                        },
                        {
                            label: "Vertrek",
                            value: formatDate(reservation.departureDate),
                        },
                        {
                            label: "Aantal gasten",
                            value: reservation.guests,
                        },
                        {
                            label: "Status",
                            value: reservation.status,
                        },
                        {
                            label: "Betaalstatus",
                            value:
                                reservation.paymentStatus === "PAID"
                                    ? "Betaald"
                                    : "Niet betaald",
                        },
                        {
                            label: "Totaalbedrag",
                            value: new Intl.NumberFormat("nl-NL", {
                                style: "currency",
                                currency: "EUR",
                            }).format(reservation.totalPrice),
                        },
                        {
                            label: "Opmerkingen",
                            value:
                                reservation.notes ||
                                "Geen opmerkingen",
                            preserveWhitespace: true,
                            fullWidth: true,
                        },
                    ]}
                />
                <aside className={styles.sidebar}>
                    <AdminStatusForm
                        defaultValue={reservation.status}
                        options={[
                            {
                                value: "PENDING",
                                label: "In behandeling"
                            },
                            {
                                value: "CONFIRMED",
                                label: "Bevestigd"
                            },
                            {
                                value: "CANCELLED",
                                label: "Geannuleerd"
                            },
                            {
                                value: "COMPLETED",
                                label: "Afgerond",
                            },
                        ]}
                        isSubmitting={updateStatusMutation.isPending}
                        onSubmit={handleStatusSubmit}
                    />

                    <AdminDangerSection
                        title="Reservering verwijderen"
                        buttonLabel="Verwijderen"
                        description="Verwijder alleen testreserveringen, spam of foutieve dubbele reserveringen."
                        onClick={() => setIsDeleteModalOpen(true)}
                    />
                </aside>
            </div>
            <DeleteModal
                isOpen={isDeleteModalOpen}
                title="Reservering verwijderen"
                message="Weet je zeker dat je deze reservering definitief wilt verwijderen?"
                itemName={`${reservation.firstName} ${reservation.lastName}`}
                isPending={
                    deleteReservationMutation.isPending
                }
                onClose={() =>
                    setIsDeleteModalOpen(false)
                }
                onConfirm={handleDelete}
            />
        </div>
    );
}