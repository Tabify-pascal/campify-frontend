/**
 * @file CurrentImage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-08-20
 */

import styles from "./CurrentImage.module.css";

type Props = {
    src: string;
    alt: string;
    label?: string;
};

/**
 * Displays the currently stored image within a form.
 *
 * @param props - The image configuration.
 * @param props.src - The image source URL.
 * @param props.alt - The alternative text for the image.
 * @param props.label - An optional label displayed above the image.
 */
export default function CurrentImage({
    src, 
    alt, 
    label = "Huidige afbeelding",
}: Props) {
    return (
        <div className={styles.currentImage}>
            <span>{label}</span>
            <img
                src={src}
                alt={alt}
            />
        </div>
    );
}