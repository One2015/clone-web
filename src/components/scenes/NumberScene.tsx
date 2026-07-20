import styles from "../scenes.module.css";

export interface NumberStat {
  lead?: string;
  heading: string;
  footer: string;
}

export const NUMBER_A: NumberStat = {
  heading: "20+ million users",
  footer: "OF OUR PRODUCTS WORLDWIDE",
};

export const NUMBER_B: NumberStat = {
  lead: "GREW 2 PRODUCTS TO",
  heading: "1+ million MAU",
  footer: "IN 1 YEAR",
};

export default function NumberScene({ stat }: { stat: NumberStat }) {
  return (
    <section className={styles.number} aria-label={stat.heading}>
      {stat.lead && <p className={styles.numberLead}>{stat.lead}</p>}
      <h2 className={styles.numberHeading}>{stat.heading}</h2>
      <p className={styles.numberFooter}>{stat.footer}</p>
    </section>
  );
}
