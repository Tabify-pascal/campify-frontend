/**
 * @file SpotCard.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link } from "react-router-dom";

import type { Spot } from "../../types/Spot";
import { getImageUrl } from "../../../../utils/getImageUrl";

import styles from "./SpotCard.module.css";

type Props = {
    spot: Spot;
    searchParams?: URLSearchParams;
};

/**
 * Displays a camping spot summary.
 *
 * Preserves optional booking search criteria when navigating
 * to the camping spot details.
 *
 * @param props - The camping spot card configuration.
 * @param props.spot - The camping spot to display.
 * @param props.searchParams - Optional search parameters to preserve.
 */
export default function SpotCard({
    spot,
    searchParams,
}: Props) {
    const detailUrl = searchParams
        ? `/plaatsen/${spot.id}?${searchParams.toString()}`
        : `/plaatsen/${spot.id}`;

    return (
        <article className={styles.card}>
            <div className={styles.image}>
                <img
                    src={getImageUrl(spot.imageUrl)}
                    alt={spot.name}
                />
            </div>

            <div className={styles.content}>
                <h3>{spot.name}</h3>

                <p>{spot.description}</p>

                <div className={styles.meta}>
                    <span>👥 {spot.capacity}</span>
                    <span>€ {spot.pricePerNight}/nacht</span>
                </div>

                <Link
                    to={detailUrl}
                    className={styles.link}
                >
                    Bekijk plek
                </Link>
            </div>
        </article>
    );
}