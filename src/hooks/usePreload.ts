import { useEffect, useState } from "react";
import { PRELOAD_IMAGES } from "../data/assets";

// Preloads critical images and gives fonts a moment to settle, then reports
// ready so the interface can fade in over the already-black background.
export function usePreload(): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const MAX_WAIT = 3500; // don't block forever on a slow/blocked asset

    const imgPromise = Promise.all(
      PRELOAD_IMAGES.map(
        (src) =>
          new Promise<void>((resolve) => {
            const img = new Image();
            img.onload = () => resolve();
            img.onerror = () => resolve();
            img.src = src;
          })
      )
    );

    const fontPromise =
      "fonts" in document
        ? (document as Document & { fonts: FontFaceSet }).fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const timeout = new Promise<void>((resolve) => window.setTimeout(resolve, MAX_WAIT));

    Promise.race([Promise.all([imgPromise, fontPromise]).then(() => undefined), timeout]).then(() => {
      if (!cancelled) {
        // A double rAF ensures the first paint happens black before we fade in.
        requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && setReady(true)));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
