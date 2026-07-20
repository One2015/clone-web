import { useEffect, useRef } from "react";
import { PRESS_CARDS } from "../../data/press";
import styles from "../scenes.module.css";

interface Props {
  isMobile: boolean;
  reducedMotion: boolean;
  registerScrollEl: (el: HTMLElement | null) => void;
}

function CardBody({ index }: { index: number }) {
  const c = PRESS_CARDS[index];
  return (
    <>
      <div>
        <span className={styles.pressName}>{c.name}</span>
        <span className={styles.pressHandle}>{c.handle}</span>
      </div>
      <p className={styles.pressExcerpt}>{c.excerpt}</p>
      <a className={styles.pressMore} href={c.link} target="_blank" rel="noreferrer">
        READ MORE
      </a>
    </>
  );
}

export default function PressScene({ isMobile, reducedMotion, registerScrollEl }: Props) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isMobile) {
      registerScrollEl(scrollRef.current);
      return () => registerScrollEl(null);
    }
    return undefined;
  }, [isMobile, registerScrollEl]);

  // Subtle pointer parallax on the two largest desktop cards only.
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-parallax]"));
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        nodes.forEach((n) => {
          const depth = Number(n.dataset.parallax) || 0;
          n.style.setProperty("--px", `${(-nx * depth).toFixed(1)}px`);
          n.style.setProperty("--py", `${(-ny * depth).toFixed(1)}px`);
        });
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [isMobile, reducedMotion]);

  if (isMobile) {
    return (
      <section className={styles.pressMobile} ref={scrollRef} aria-label="Press">
        <h2 className={styles.pressHeadingMobile}>
          <span>Press about</span>
          <span>our products</span>
        </h2>
        {PRESS_CARDS.map((c, i) => (
          <article
            className={styles.mPressCard}
            key={c.handle}
            style={{ animationDelay: `${reducedMotion ? 0 : 80 + i * 60}ms` }}
          >
            <CardBody index={i} />
          </article>
        ))}
      </section>
    );
  }

  // Two of the wider cards get pointer parallax (capped ~26px).
  const parallaxIdx = new Set([5, 4]);

  return (
    <section className={styles.press} aria-label="Press" ref={rootRef}>
      <h2 className={styles.pressHeading}>
        <span>Press about</span>
        <span>our products</span>
      </h2>

      {PRESS_CARDS.map((c, i) => {
        const wantsParallax = parallaxIdx.has(i);
        // Wrapper owns absolute placement + (optional) pointer parallax so it
        // never fights the inner card's float transform.
        const wrapStyle: React.CSSProperties = {
          position: "absolute",
          left: c.left,
          top: c.top,
          width: c.width,
          zIndex: c.z,
          transform: wantsParallax ? "translate(var(--px,0px), var(--py,0px))" : undefined,
        };
        const cardStyle: React.CSSProperties = {
          ["--rot" as string]: c.rotate,
          ["--float-dur" as string]: c.duration,
          animationDelay: reducedMotion ? "0ms" : `${440 + i * 95}ms, ${c.delay}`,
        };
        return (
          <div
            key={c.handle}
            style={wrapStyle}
            {...(wantsParallax ? { "data-parallax": 26 } : {})}
          >
            <article
              className={`${styles.pressCard} ${styles.pressCardStatic} ${
                reducedMotion ? "" : styles.pressFloat
              }`}
              style={cardStyle}
            >
              <CardBody index={i} />
            </article>
          </div>
        );
      })}
    </section>
  );
}
