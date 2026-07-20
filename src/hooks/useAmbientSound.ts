import { useCallback, useEffect, useRef, useState } from "react";
import { AMBIENT_SRC } from "../data/assets";

const FADE_MS = 400;
const TARGET_VOL = 0.55;

// Manages a looping ambient track that starts muted (off) and only becomes
// audible after explicit user activation. Volume fades in/out over ~400ms.
export function useAmbientSound() {
  const [on, setOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio(AMBIENT_SRC);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";
    audioRef.current = audio;
    return () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeTo = useCallback((target: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const start = audio.volume;
    const startT = performance.now();
    fadeRef.current = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - startT) / FADE_MS);
      audio.volume = start + (target - start) * t;
      if (t >= 1) {
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        fadeRef.current = null;
        onDone?.();
      }
    }, 16);
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setOn((prev) => {
      const next = !prev;
      if (next) {
        void audio.play().then(() => fadeTo(TARGET_VOL)).catch(() => undefined);
      } else {
        fadeTo(0, () => audio.pause());
      }
      return next;
    });
  }, [fadeTo]);

  return { on, toggle };
}
