import styles from "../scenes.module.css";

export default function HeroScene() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <h1 id="hero-heading" className={`${styles.heroHeading} ${styles.riseIn}`}>
        <span>AI startups at</span>
        <span>rocket speed</span>
      </h1>
      <p className={`${styles.heroSub} ${styles.riseInDelay}`}>
        TURN CONCEPTS INTO REAL PRODUCTS — USED, SCALED AND MONETIZED
      </p>
      <span className={styles.scrollHint}>SCROLL DOWN TO EXPLORE</span>
    </section>
  );
}
