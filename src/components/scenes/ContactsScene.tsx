import { useEffect, useRef, useState } from "react";
import { MOON_SRC } from "../../data/assets";
import styles from "../scenes.module.css";

const DETAIL_LINES = [
  "2026, BOILER LAB FZ-LLC",
  "ADDRESS: RAS AL KHAIMAH ECONOMIC ZONE, RAKEZ",
  "BUSINESS ZONES, BUSINESS CENTER 03,",
  "UNIT B04-515",
  "HELLO@BOILERLAB.AI",
];

interface Props {
  final: boolean;
  reducedMotion: boolean;
}

export default function ContactsScene({ final, reducedMotion }: Props) {
  // Number of fully revealed detail lines (typewriter, line by line).
  const [linesShown, setLinesShown] = useState(reducedMotion && final ? DETAIL_LINES.length : 0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    if (!final) {
      setLinesShown(0);
      return;
    }
    if (reducedMotion) {
      setLinesShown(DETAIL_LINES.length);
      return;
    }
    // Reveal each line after the button settles.
    const base = 700;
    for (let i = 1; i <= DETAIL_LINES.length; i++) {
      timersRef.current.push(
        window.setTimeout(() => setLinesShown(i), base + i * 260)
      );
    }
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [final, reducedMotion]);

  return (
    <section className={styles.contacts} aria-label="Contacts">
      <div className={`${styles.moonWrap} ${final ? styles.settled : ""}`}>
        <img className={styles.moonImg} src={MOON_SRC} alt="" aria-hidden="true" />
      </div>

      <div className={styles.contactsContent}>
        <h2 className={`${styles.contactsHeading} ${final ? "" : styles.arrival}`}>
          <span>Let's fly to the</span>
          <span>Moon together</span>
        </h2>

        <div className={`${styles.contactBtnWrap} ${final ? styles.reveal : ""}`}>
          <a className={styles.primaryBtn} href="mailto:hello@boilerlab.ai">
            Contact us →
          </a>
        </div>

        <div className={styles.details} aria-live="polite">
          {DETAIL_LINES.map((line, i) => {
            if (i >= linesShown) return null;
            const isLast = i === linesShown - 1 && linesShown < DETAIL_LINES.length;
            return (
              <span className={styles.detailLine} key={line}>
                {line}
                {isLast && !reducedMotion && <span className={styles.cursor}>_</span>}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
