/**
 * @file NotFoundPage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import { Link } from "react-router-dom";

/**
 * Displays a fallback page with a link to the home page.
 */
export default function NotFoundPage() {
    return (
        <main>
            <h1>Pagina niet gevonden</h1>
            <p>Deze pagina bestaat niet.</p>
            <Link to="/">Terug naar home</Link>
        </main>
    )
}