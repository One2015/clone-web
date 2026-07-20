import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export interface StarfieldHandle {
  /** Kick the forward speed up; it eases back to idle on its own. */
  warp: () => void;
}

interface Props {
  /** Target visibility 0..1. Products fades this near 0. */
  fade: number;
  reducedMotion: boolean;
}

interface Star {
  x: number; // -1..1 (world, pre-aspect)
  y: number;
  z: number; // depth 0..1
  r: number; // base radius factor
  o: number; // base opacity
  bloom: boolean;
  psx: number; // previous projected x
  psy: number; // previous projected y
  hasPrev: boolean;
}

const IDLE_SPEED = 0.00042;
const WARP_SPEED = 0.011;
const STAR_MIN = 190;
const STAR_MAX = 250;

// A tiny deterministic-ish PRNG seeded from index avoids Math.random (blocked
// in some sandboxes) while still spreading stars around.
function rand(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const StarfieldCanvas = forwardRef<StarfieldHandle, Props>(function StarfieldCanvas(
  { fade, reducedMotion },
  ref
) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const speedRef = useRef(IDLE_SPEED);
  const fadeTargetRef = useRef(fade);
  const fadeCurRef = useRef(fade);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const starsRef = useRef<Star[]>([]);
  const reducedRef = useRef(reducedMotion);

  reducedRef.current = reducedMotion;

  useImperativeHandle(ref, () => ({
    warp: () => {
      if (reducedRef.current) return;
      speedRef.current = WARP_SPEED;
    },
  }));

  // Track fade target reactively without restarting the loop.
  useEffect(() => {
    fadeTargetRef.current = fade;
  }, [fade]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let cx = 0;
    let cy = 0;
    let focal = 0;
    let dpr = 1;

    const initStars = () => {
      const count = Math.round(STAR_MIN + rand(1) * (STAR_MAX - STAR_MIN));
      const arr: Star[] = new Array(count);
      const bloomCount = 8;
      for (let i = 0; i < count; i++) {
        arr[i] = {
          x: (rand(i * 3.1 + 0.5) * 2 - 1) * 1.6,
          y: (rand(i * 7.7 + 1.3) * 2 - 1) * 1.6,
          z: rand(i * 2.3 + 5.1) * 0.9 + 0.1,
          r: rand(i * 5.9 + 2.2) * 1.4 + 0.4,
          o: rand(i * 9.2 + 3.4) * 0.5 + 0.4,
          bloom: i < bloomCount,
          psx: 0,
          psy: 0,
          hasPrev: false,
        };
      }
      starsRef.current = arr;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w / 2;
      cy = h / 2;
      focal = Math.min(w, h) * 0.9;
    };

    initStars();
    resize();
    window.addEventListener("resize", resize);

    const onPointer = (e: PointerEvent) => {
      pointerRef.current.tx = (e.clientX / w - 0.5) * 2;
      pointerRef.current.ty = (e.clientY / h - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const stars = starsRef.current;
    const PARALLAX = 11; // px cap

    const tick = () => {
      const speed = speedRef.current;
      const warping = speed > IDLE_SPEED * 2.2;

      // Ease speed back to idle.
      speedRef.current += (IDLE_SPEED - speed) * 0.06;

      // Ease fade. Fade-in is faster than fade-out (approx 120ms vs 520ms).
      const ft = fadeTargetRef.current;
      const fc = fadeCurRef.current;
      const fadeRate = ft > fc ? 0.22 : 0.06;
      fadeCurRef.current += (ft - fc) * fadeRate;
      const alpha = fadeCurRef.current;

      // Ease pointer parallax.
      const p = pointerRef.current;
      p.x += (p.tx - p.x) * 0.05;
      p.y += (p.ty - p.y) * 0.05;
      const ox = reducedRef.current ? 0 : -p.x * PARALLAX;
      const oy = reducedRef.current ? 0 : -p.y * PARALLAX;

      ctx.clearRect(0, 0, w, h);

      if (alpha < 0.01) {
        rafRef.current = requestAnimationFrame(tick);
        return;
      }

      ctx.globalAlpha = 1;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];

        if (!reducedRef.current) {
          s.z -= speed;
          if (s.z <= 0.02) {
            s.z = 1;
            s.x = (rand(i * 3.1 + s.y * 13.3) * 2 - 1) * 1.6;
            s.y = (rand(i * 7.7 + s.x * 11.1) * 2 - 1) * 1.6;
            s.hasPrev = false;
          }
        }

        const inv = 1 / s.z;
        const sx = s.x * inv * focal + cx + ox;
        const sy = s.y * inv * focal + cy + oy;
        const size = Math.max(0.3, s.r * (1 - s.z) * 2.2);
        const op = Math.min(1, s.o * (1 - s.z * 0.5)) * alpha;

        if (s.bloom) {
          const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, size * 6);
          g.addColorStop(0, `rgba(226,232,245,${(op * 0.9).toFixed(3)})`);
          g.addColorStop(1, "rgba(226,232,245,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(sx, sy, size * 6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Warp streaks.
        if (warping && s.hasPrev && !reducedRef.current) {
          ctx.strokeStyle = `rgba(214,222,238,${(op * 0.7).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, size * 0.7);
          ctx.beginPath();
          ctx.moveTo(s.psx, s.psy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        }

        ctx.fillStyle = `rgba(233,238,248,${op.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fill();

        s.psx = sx;
        s.psy = sy;
        s.hasPrev = true;
      }

      // Faint constellation lines during transitions (cheap subset).
      if (warping && !reducedRef.current) {
        const SUB = 46;
        const THRESH = 150;
        for (let i = 0; i < SUB; i++) {
          const a = stars[i];
          for (let j = i + 1; j < SUB; j++) {
            const b = stars[j];
            const dx = a.psx - b.psx;
            const dy = a.psy - b.psy;
            const d2 = dx * dx + dy * dy;
            if (d2 < THRESH * THRESH) {
              const t = 1 - Math.sqrt(d2) / THRESH;
              ctx.strokeStyle = `rgba(190,205,225,${(0.13 * t * alpha).toFixed(3)})`;
              ctx.lineWidth = 0.6;
              ctx.beginPath();
              ctx.moveTo(a.psx, a.psy);
              ctx.lineTo(b.psx, b.psy);
              ctx.stroke();
            }
          }
        }
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        display: "block",
      }}
    />
  );
});

export default StarfieldCanvas;
