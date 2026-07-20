import { useMemo } from "react";
import styles from "../scenes.module.css";

const LINE1 =
  "We're building digital startups to kick the routine off people's lives. We believe AI should do the boring part of our job, so we're helping it to conquer the world! We are those who generate the steam for technology improvement.";
const LINE2 = "We're Boiler Lab.";

// Giant cropped background words that the "camera" flies through.
const BG_WORDS = [
  { text: "STEAM", top: "-8%", left: "-6%", size: "22vw", dur: "20s" },
  { text: "ROUTINE", top: "52%", left: "40%", size: "18vw", dur: "24s" },
  { text: "AI", top: "18%", left: "72%", size: "24vw", dur: "17s" },
  { text: "WORLD", top: "70%", left: "-4%", size: "16vw", dur: "22s" },
];

interface Props {
  reducedMotion: boolean;
}

export default function MissionScene({ reducedMotion }: Props) {
  // Split into words (kept unbreakable) and letters (revealed sequentially).
  const rendered = useMemo(() => {
    let charIndex = 0;
    const buildWords = (text: string) =>
      text.split(" ").map((word, wi) => (
        <span className={styles.word} key={`${wi}-${word}`}>
          {Array.from(word).map((ch, ci) => {
            const delay = reducedMotion ? 0 : charIndex * 11; // fast cinematic pace
            charIndex += 1;
            return (
              <span
                className={styles.letter}
                key={ci}
                style={{ animationDelay: `${delay}ms` }}
              >
                {ch}
              </span>
            );
          })}
        </span>
      ));
    return { line1: buildWords(LINE1), line2: buildWords(LINE2) };
  }, [reducedMotion]);

  return (
    <section className={styles.mission} aria-label="Mission statement">
      <div className={styles.missionBg} aria-hidden="true">
        {BG_WORDS.map((w) => (
          <span
            key={w.text}
            className={styles.missionBgWord}
            style={{ top: w.top, left: w.left, fontSize: w.size, animationDuration: w.dur }}
          >
            {w.text}
          </span>
        ))}
      </div>

      <div className={styles.missionInner}>
        <p className={styles.missionText}>
          {rendered.line1}
          <span className={styles.missionSecond}>{rendered.line2}</span>
        </p>
      </div>
    </section>
  );
}
