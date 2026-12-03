/**
 * @file AdminTable.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-18
 */

import type { ReactNode } from "react"
import Pagination from "../../../../components/ui/Pagination/Pagination";
import styles from "./AdminTable.module.css";

type Column = {
    key: string;
    label: string;
};

/**
 * Defines pagination state and navigation behavior.
 */
type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

type Props<T> = {
    columns: Column[];
    items: T[];
    getKey: (item: T) => string;
    renderRow: (item: T) => ReactNode;
    emptyMessage?: string;
    pagination?: PaginationProps;
};

/**
 * Displays a reusable management table with configurable columns,
 * custom row rendering, an empty state and optional pagination.
 *
 * @typeParam T - The type of item displayed in the table.
 * @param props - The table configuration.
 * @param props.columns - The column identifiers and headings.
 * @param props.items - The items displayed in the table.
 * @param props.getKey - Function returning a unique key for each item.
 * @param props.renderRow - Function rendering the table cells for an item.
 * @param props.emptyMessage - The message displayed when no items are available.
 * @param props.pagination - Optional pagination state and navigation callback.
 */
export default function AdminTable<T>({
    columns,
    items,
    getKey,
    renderRow,
    emptyMessage = "Er zijn geen items gevonden.",
    pagination,
}: Props<T>) {
    return (
        <div className={styles.tableCard}>
            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            {columns.map((column) => (
                                <th key={column.key}>
                                    {column.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {items.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className={styles.emptyState}
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        ) : (
                            items.map((item) => (
                                <tr key={getKey(item)}>
                                    {renderRow(item)}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            
            {pagination && pagination.totalPages > 1 && (
                <div className={styles.pagination}>
                    <Pagination
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        onPageChange={pagination.onPageChange}
                    />
                </div>
            )}
        </div>
    )
}