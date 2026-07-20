import { LOGO_SRC } from "../data/assets";
import styles from "./SiteHeader.module.css";

interface Props {
  soundOn: boolean;
  onToggleSound: () => void;
}

function SpeakerIcon({ on }: { on: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
      {on ? (
        <>
          <path d="M16 8.5a4 4 0 0 1 0 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M18.5 6a7.5 7.5 0 0 1 0 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </>
      ) : (
        <path d="M17 9.5l4 5m0-5l-4 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      )}
    </svg>
  );
}

export default function SiteHeader({ soundOn, onToggleSound }: Props) {
  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.soundToggle}
        aria-pressed={soundOn}
        aria-label={soundOn ? "Turn ambient sound off" : "Turn ambient sound on"}
        onClick={onToggleSound}
      >
        <span className={`${styles.dot} ${soundOn ? styles.live : ""}`} aria-hidden="true" />
        <span className={styles.label}>SOUND: {soundOn ? "ON" : "OFF"}</span>
        <span className={styles.icon}>
          <SpeakerIcon on={soundOn} />
        </span>
      </button>

      <img className={styles.logo} src={LOGO_SRC} alt="Boiler Lab" width={220} height={40} />
    </header>
  );
}
