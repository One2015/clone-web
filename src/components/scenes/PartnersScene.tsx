import { useEffect, useState } from "react";
import { PARTNERS } from "../../data/partners";
import styles from "../scenes.module.css";

interface Props {
  reducedMotion: boolean;
}

// The staged reveal timeline (ms). Kept in one place for clarity.
const T_LIFT = 480;
const T_STRIP = 1080;
const T_EXPAND = 1180;
const T_MARQUEE = 1420;

export default function PartnersScene({ reducedMotion }: Props) {
  const [lifted, setLifted] = useState(reducedMotion);
  const [stripVisible, setStripVisible] = useState(reducedMotion);
  const [expanded, setExpanded] = useState(reducedMotion);
  const [marquee, setMarquee] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) return;
    const timers = [
      window.setTimeout(() => setLifted(true), T_LIFT),
      window.setTimeout(() => setStripVisible(true), T_STRIP),
      window.setTimeout(() => setExpanded(true), T_EXPAND),
      window.setTimeout(() => setMarquee(true), T_MARQUEE),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reducedMotion]);

  // Repeat the logo set three times for a seamless -33.3333% marquee loop.
  const loop = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <section className={styles.partners} aria-label="Partners">
      <div className={`${styles.partnersCopy} ${lifted ? styles.lifted : ""}`}>
        <p className={styles.monoLabel}>BECAME</p>
        <h2 className={styles.partnersHeading}>
          <span>Essential</span>
          <span>on AI market</span>
        </h2>
        <p className={styles.monoLabel}>GREW B2B ECOSYSTEM PRODUCT</p>
      </div>

      <div className={`${styles.panelWrap} ${stripVisible ? styles.show : ""}`}>
        <div className={`${styles.panel} ${expanded ? styles.expanded : ""}`}>
          <span className={styles.panelLabel}>OUR PARTNERS:</span>

          <div className={`${styles.marquee} ${marquee ? styles.show : ""}`}>
            <span className={`${styles.marqueeMask} ${styles.left}`} aria-hidden="true" />
            <div
              className={styles.marqueeTrack}
              style={reducedMotion ? { animation: "none" } : undefined}
            >
              {loop.map((p, i) => (
                <img
                  key={`${p.name}-${i}`}
                  className={styles.marqueeLogo}
                  src={p.logo}
                  alt={i < PARTNERS.length ? p.name : ""}
                  aria-hidden={i >= PARTNERS.length}
                  loading="eager"
                />
              ))}
            </div>
            <span className={`${styles.marqueeMask} ${styles.right}`} aria-hidden="true" />
          </div>

          <span className={`${styles.handle} ${styles.tl}`} aria-hidden="true" />
          <span className={`${styles.handle} ${styles.tr}`} aria-hidden="true" />
          <span className={`${styles.handle} ${styles.bl}`} aria-hidden="true" />
          <span className={`${styles.handle} ${styles.br}`} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
