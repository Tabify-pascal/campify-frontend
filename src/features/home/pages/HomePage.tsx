/**
 * @file HomePage.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import Hero from "../components/Hero/Hero"
import BookingSearch from "../components/BookingSearch/BookingSearch"

/**
 * Displays the public homepage by combining the introductory
 * hero section with the booking search form.
 */
export default function HomePage(){
    return (
        <>
            <Hero />
            <BookingSearch/>
        </>
        
    )
}