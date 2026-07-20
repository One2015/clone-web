import { useEffect, useRef } from "react";
import { NAV_ITEMS, type SceneId } from "../data/scenes";
import styles from "./SectionNavigation.module.css";

interface Props {
  activeHash: string; // hash of the active nav item, or "" for hero
  onJump: (scene: SceneId) => void;
}

export default function SectionNavigation({ activeHash, onJump }: Props) {
  const activeRef = useRef<HTMLButtonElement | null>(null);

  // Keep the active item centered on mobile's scrollable track.
  useEffect(() => {
    const el = activeRef.current;
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }, [activeHash]);

  return (
    <nav className={styles.nav} aria-label="Sections">
      <div className={styles.track}>
        {NAV_ITEMS.map((item, i) => {
          const isActive = item.hash === activeHash;
          return (
            <div className={styles.item} key={item.hash}>
              <button
                ref={isActive ? activeRef : undefined}
                type="button"
                className={`${styles.label} ${isActive ? styles.active : ""}`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => onJump(item.target)}
              >
                {item.label}
              </button>
              {i < NAV_ITEMS.length - 1 && <span className={styles.divider} aria-hidden="true" />}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
