/**
 * @file NewsCard.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link } from "react-router-dom";
import type { NewsItem } from "../../types/NewsItem";
import { formatDate } from "../../../../utils/formatDate" 
import { getImageUrl } from "../../../../utils/getImageUrl";
import styles from "./NewsCard.module.css";

type Props = {
    newsItem: NewsItem;
};

/**
 * Displays a news summary card with an image, publication date,
 * title, excerpt and a link to the full news article.
 *
 * @param props - The news card configuration.
 * @param props.newsItem - The news item to display.
 */
export default function NewsCard({ newsItem }: Props){
    return (
        <article className={styles.card}>
            <div className={styles.image}>
                <img
                    src={getImageUrl(newsItem.imageUrl)}
                    alt={newsItem.title}
                    loading="lazy"
                />
            </div>

            <div className={styles.content}>
                <span className={styles.date}>
                    {formatDate(newsItem.date)}
                </span>
                <h2>{newsItem.title}</h2>

                <p>{newsItem.excerpt}</p>

                <Link
                    to={`/nieuws/${newsItem.id}`}
                    className={styles.link}
                >
                    Lees meer
                </Link>
            </div>
        </article>
    );
}

