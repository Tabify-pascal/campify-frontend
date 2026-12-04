/**
 * @file NewsDetailPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { useParams } from "react-router-dom";
import Button from "../../../components/ui/Button/Button";
import { useNewsItem } from "../queries/useNewsItem";
import { formatDate } from "../../../utils/formatDate";
import { getImageUrl } from "../../../utils/getImageUrl";

import MessageCard from "../../../components/ui/MessageCard/MessageCard";
import LoadingState from "../../../components/ui/LoadingState/LoadingState";
import styles from "./NewsDetailPage.module.css";

/**
 * Displays the full content of a specific news article.
 *
 * Handles loading, retrieval errors and missing news items.
 */
export default function NewsDetailPage(){
    const { newsId } = useParams();
    const { data: newsItem, isLoading, error } = useNewsItem(newsId);

    if (isLoading) {
        return <LoadingState/>;
    }

    if ( error || !newsItem) {
        return (
            <MessageCard
                title="Nieuwsbericht niet gevonden"
                message="Dit nieuwsbericht bestaat niet"
                linkTo="/nieuws"
                linkText="Terug naar nieuws"
            />
        );
    }

    return (
        <article className={styles.article}>
            <div className={styles.image}>
                <img 
                    src={getImageUrl(newsItem.imageUrl) || "/images/news/nieuws.jpg"}
                    alt={newsItem.title}
                />
            </div>

            <div className={styles.content}>
                <span className={styles.date}>{formatDate(newsItem.date)}</span>

                <h1>{newsItem.title}</h1>

                <p className={styles.excerpt}>{newsItem.excerpt}</p>

                <p>{newsItem.content}</p>

                <div className={styles.actions}>
                    <Button to="/nieuws" variant="secondary">
                        Terug naar nieuws
                    </Button>
                </div>
            </div>
        </article>
    );
}