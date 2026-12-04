/**
 * @file AdminReservationsPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-28
 */

import { useState } from "react";

import PageHeader from "../../../../components/layout/PageHeader/PageHeader";
import MessageCard from "../../../../components/ui/MessageCard/MessageCard";
import LoadingState from "../../../../components/ui/LoadingState/LoadingState";
import DeleteModal from "../../../../components/ui/DeleteModal/DeleteModal";
import { formatDate } from "../../../../utils/formatDate";
import { usePagination } from "../../../../hooks/usePagination";

import AdminTable from "../../components/AdminTable/AdminTable";
import AdminStatusBadge from "../../components/AdminStatusBadge/AdminStatusBadge";
import AdminViewButton from "../../components/AdminActionButton/AdminViewButton";
import AdminDeleteButton from "../../components/AdminActionButton/AdminDeleteButton";

import { useAdminReservations } from "../queries/useAdminReservations";
import { useDeleteReservation } from "../mutations/useDeleteReservation";

import type { AdminReservation } from "../types/AdminReservation";
import type { ReservationStatus } from "../../../reservations/types/ReservationStatus";

import styles from "../../components/AdminIndex/AdminIndex.module.css";

const columns = [
    { key: "name", label: "Naam" },
    { key: "spot", label: "Spot" },
    { key: "arrivalDate", label: "Aankomst" },
    { key: "guests", label: "Gasten" },
    { key: "status", label: "Status" },
    { key: "source", label: "Bron" },
    { key: "actions", label: "Acties" },
];

/**
 * Extends the reservation statuses with an option
 * for displaying reservations of any status.
 */
type StatusFilter = ReservationStatus | "ALL";

/**
 * Defines the supported booking source filters,
 * including an option for displaying all sources.
 */
type SourceFilter = "CAMPIFY" | "BLOOKERS" | "ALL";

/**
 * Displays a overview of reservations from Campify and Blookers.
 *
 * Supports filtering by reservation status and booking source,
 * viewing reservation details and deleting reservations.
 *
 * Handles loading, retrieval errors and deletion confirmation.
 */
export default function AdminReservationsPage() {
    const {
        data: reservations = [],
        isLoading,
        error,
    } = useAdminReservations();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] =
        useState<StatusFilter>("ALL");
    const [sourceFilter, setSourceFilter] =
        useState<SourceFilter>("ALL");

    const [reservationToDelete, setReservationToDelete] =
        useState<AdminReservation | null>(null);

    const deleteReservation = useDeleteReservation();

    // Normalize the search term for case-insensitive matching.
    const searchTerm = search.trim().toLowerCase();

    // Apply search, status and source filters before paginating the results.
    const filteredReservations = reservations.filter(
        (reservation) => {
            const fullName =
                `${reservation.firstName} ${reservation.lastName}`
                    .toLowerCase();

            // Support searches by guest name and reservation IDs.
            const matchesSearch =
                !searchTerm ||
                fullName.includes(searchTerm) ||
                reservation.firstName
                    .toLowerCase()
                    .includes(searchTerm) ||
                reservation.lastName
                    .toLowerCase()
                    .includes(searchTerm) ||
                reservation.id
                    .toLowerCase()
                    .includes(searchTerm) ||
                (reservation.externalReservationId ?? "")
                    .toLowerCase()
                    .includes(searchTerm);

            const matchesStatus =
                statusFilter === "ALL" ||
                reservation.status === statusFilter;

            const matchesSource =
                sourceFilter === "ALL" ||
                reservation.source === sourceFilter;

            // Include only reservations that satisfy all filters.
            return (
                matchesSearch &&
                matchesStatus &&
                matchesSource
            );
        }
    );

    const {
        currentPage,
        totalPages,
        paginatedItems,
        goToPage,
    } = usePagination({
        items: filteredReservations,
        itemsPerPage: 5,
    });

    /**
     * Deletes the selected reservation and closes the
     * confirmation modal after successful deletion.
     */
    function handleConfirmDelete() {
        if (!reservationToDelete) {
            return;
        }

        deleteReservation.mutate(
            reservationToDelete.id,
            {
                onSuccess: () => {
                    setReservationToDelete(null);
                },
            }
        );
    }

    /**
     * Updates the search term and resets pagination to the first page.
     *
     * @param value - The new search term.
     */
    function handleSearchChange(value: string) {
        setSearch(value);
        goToPage(1);
    }

    /**
     * Updates the reservation status filter and resets pagination
     * to the first page.
     *
     * @param value - The selected status filter.
     */
    function handleStatusChange(value: StatusFilter) {
        setStatusFilter(value);
        goToPage(1);
    }

    /**
     * Updates the booking source filter and resets pagination
     * to the first page.
     *
     * @param value - The selected booking source filter.
     */
    function handleSourceChange(value: SourceFilter) {
        setSourceFilter(value);
        goToPage(1);
    }

    if (isLoading) {
        return <LoadingState />;
    }

    if (error) {
        return (
            <MessageCard
                title="Reserveringen konden niet worden geladen."
                message="Probeer het later opnieuw"
                linkTo="/admin"
                linkText="Terug naar het dashboard"
            />
        );
    }

    return (
        <>
            <PageHeader
                title="Reserveringen beheren"
                description="Zoek en beheer alle reserveringen."
            />

            <div className={styles.filters}>
                <input
                    type="search"
                    placeholder="Zoek op naam of reserveringsnummer..."
                    aria-label="Reserveringen zoeken"
                    value={search}
                    onChange={(event) =>
                        handleSearchChange(event.target.value)
                    }
                />

                <select
                    aria-label="Filter op status"
                    value={statusFilter}
                    onChange={(event) =>
                        handleStatusChange(
                            event.target.value as StatusFilter
                        )
                    }
                >
                    <option value="ALL">Alle statussen</option>
                    <option value="PENDING">In behandeling</option>
                    <option value="CONFIRMED">Bevestigd</option>
                    <option value="CANCELLED">Geannuleerd</option>
                    <option value="COMPLETED">Afgerond</option>
                </select>

                <select
                    aria-label="Filter op bron"
                    value={sourceFilter}
                    onChange={(event) =>
                        handleSourceChange(
                            event.target.value as SourceFilter
                        )
                    }
                >
                    <option value="ALL">Alle bronnen</option>
                    <option value="CAMPIFY">Campify</option>
                    <option value="BLOOKERS">Blookers</option>
                </select>
            </div>

            <p className={styles.resultCount}>
                {filteredReservations.length} reserveringen gevonden
            </p>

            <AdminTable
                columns={columns}
                items={paginatedItems}
                getKey={(reservation) => reservation.id}
                emptyMessage="Geen reserveringen gevonden."
                pagination={{
                    currentPage,
                    totalPages,
                    onPageChange: goToPage,
                }}
                renderRow={(reservation) => (
                    <>
                        <td>
                            {reservation.firstName}{" "}
                            {reservation.lastName}
                        </td>

                        <td>{reservation.spot.name}</td>

                        <td>
                            {formatDate(reservation.arrivalDate)}
                        </td>

                        <td>{reservation.guests}</td>

                        <td>
                            <AdminStatusBadge
                                status={reservation.status}
                            />
                        </td>

                        <td>
                            <span
                                className={
                                    reservation.source === "BLOOKERS"
                                        ? styles.blookersBadge
                                        : styles.campifyBadge
                                }
                            >
                                {reservation.source === "BLOOKERS"
                                    ? "Blookers"
                                    : "Campify"}
                            </span>
                        </td>

                        <td>
                            <div className={styles.rowActions}>
                                <AdminViewButton
                                    to={`/admin/reservations/${reservation.id}`}
                                    label="Reservering bekijken"
                                />

                                <AdminDeleteButton
                                    onClick={() =>
                                        setReservationToDelete(reservation)
                                    }
                                    label="Reservering verwijderen"
                                />
                            </div>
                        </td>
                    </>
                )}
            />

            <DeleteModal
                isOpen={reservationToDelete !== null}
                title="Reservering verwijderen"
                message="Weet je zeker dat je deze reservering definitief wilt verwijderen?"
                itemName={
                    reservationToDelete
                        ? `${reservationToDelete.firstName} ${reservationToDelete.lastName}`
                        : undefined
                }
                isPending={deleteReservation.isPending}
                onClose={() => setReservationToDelete(null)}
                onConfirm={handleConfirmDelete}
            />
        </>
    );
}