/**
 * @file AvailabilityList.tsx
 * @author Pascal Thomasse Mol
 * @since 2026-07-09
 */

import styles from "./AvailabilityList.module.css"

type Props = { 
    unavailableDates: string[];
};

/**
 * Displays unavailable dates for a requested period
 * or an availability message when no unavailable dates are present.
 *
 * @param props - The availability list configuration.
 * @param props.unavailableDates - The dates marked as unavailable.
 */
export default function AvailabilityList({ unavailableDates }: Props) {
  if (unavailableDates.length === 0) {
    return (
      <div className={styles.card}>
        <h2>Beschikbaarheid</h2>
        <p>Deze plek is volledig beschikbaar in de gekozen periode.</p>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <h2>Niet beschikbaar</h2>

      <div className={styles.dates}>
        {unavailableDates.map((date) => (
          <span key={date}>{date}</span>
        ))}
      </div>
    </div>
  );
}