import { useCallback, useEffect, useRef, useState } from "react";
import { PRODUCTS } from "../data/products";
import { SCENE_ORDER, type SceneId } from "../data/scenes";

const PRODUCT_STEPS = PRODUCTS.length; // 8
const WHEEL_COOLDOWN = 680; // ms
const TRANSITION_LOCK = 1180; // ms — matches the 1.18s vertical move
const TOUCH_THRESHOLD = 48; // px
const WHEEL_DELTA_MIN = 8; // ignore trivial trackpad jitter

export type Direction = 1 | -1;

export interface SceneState {
  index: number; // index into SCENE_ORDER
  scene: SceneId;
  productStep: number; // 0..PRODUCT_STEPS-1, only meaningful for "products"
  direction: Direction; // last travel direction (for transition choreography)
  transitioning: boolean;
}

interface Options {
  onNavigate?: (dir: Direction) => void; // fires when a real transition starts (drives starfield warp)
}

// Whether an internal scroll container can still scroll further in `dir`.
// When it can, gestures feed the container instead of changing scenes.
function canScroll(el: HTMLElement | null, dir: Direction): boolean {
  if (!el) return false;
  const atTop = el.scrollTop <= 1;
  const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
  return dir === 1 ? !atBottom : !atTop;
}

export function useSceneMachine({ onNavigate }: Options = {}) {
  const [state, setState] = useState<SceneState>(() => ({
    index: 0,
    scene: SCENE_ORDER[0],
    productStep: 0,
    direction: 1,
    transitioning: false,
  }));

  const stateRef = useRef(state);
  stateRef.current = state;

  const lastNavRef = useRef(0);
  const lockTimerRef = useRef<number | null>(null);
  const scrollElRef = useRef<HTMLElement | null>(null);
  const onNavigateRef = useRef(onNavigate);
  onNavigateRef.current = onNavigate;

  // Mobile scrollable scenes register their scroll container here so gestures
  // scroll the content and only advance scenes at the boundary.
  const registerScrollEl = useCallback((el: HTMLElement | null) => {
    scrollElRef.current = el;
  }, []);

  const beginLock = useCallback(() => {
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      setState((s) => ({ ...s, transitioning: false }));
      lockTimerRef.current = null;
    }, TRANSITION_LOCK);
  }, []);

  const move = useCallback(
    (dir: Direction) => {
      const now = performance.now();
      const s = stateRef.current;
      if (s.transitioning) return;
      if (now - lastNavRef.current < WHEEL_COOLDOWN) return;

      // Let an internal scrollable consume the gesture until it hits a boundary.
      if (canScroll(scrollElRef.current, dir)) return;

      const cur = s.scene;

      // Internal product deck stepping (desktop only — mobile scrolls instead).
      if (cur === "products" && !scrollElRef.current) {
        if (dir === 1 && s.productStep < PRODUCT_STEPS - 1) {
          lastNavRef.current = now;
          onNavigateRef.current?.(dir);
          setState((p) => ({ ...p, productStep: p.productStep + 1, direction: 1, transitioning: true }));
          beginLock();
          return;
        }
        if (dir === -1 && s.productStep > 0) {
          lastNavRef.current = now;
          onNavigateRef.current?.(dir);
          setState((p) => ({ ...p, productStep: p.productStep - 1, direction: -1, transitioning: true }));
          beginLock();
          return;
        }
      }

      const nextIndex = s.index + dir;
      if (nextIndex < 0 || nextIndex >= SCENE_ORDER.length) return;

      const nextScene = SCENE_ORDER[nextIndex];
      // Entering products: front → step 0, back → last step.
      const productStep = nextScene === "products" ? (dir === 1 ? 0 : PRODUCT_STEPS - 1) : 0;

      lastNavRef.current = now;
      onNavigateRef.current?.(dir);
      setState({
        index: nextIndex,
        scene: nextScene,
        productStep,
        direction: dir,
        transitioning: true,
      });
      beginLock();
    },
    [beginLock]
  );

  const advance = useCallback(() => move(1), [move]);
  const retreat = useCallback(() => move(-1), [move]);

  const jumpTo = useCallback(
    (scene: SceneId) => {
      const s = stateRef.current;
      const nextIndex = SCENE_ORDER.indexOf(scene);
      if (nextIndex < 0 || nextIndex === s.index) return;
      const dir: Direction = nextIndex > s.index ? 1 : -1;
      onNavigateRef.current?.(dir);
      // Jumping resets any internal scene substep to its entry state.
      setState({
        index: nextIndex,
        scene,
        productStep: 0,
        direction: dir,
        transitioning: true,
      });
      lastNavRef.current = performance.now();
      beginLock();
    },
    [beginLock]
  );

  // Global input listeners.
  useEffect(() => {
    let touchStartY = 0;
    let touchActive = false;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < WHEEL_DELTA_MIN) return;
      const dir: Direction = e.deltaY > 0 ? 1 : -1;
      // If an internal scrollable can still scroll, let the browser do it.
      if (canScroll(scrollElRef.current, dir)) return;
      e.preventDefault();
      move(dir);
    };

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      switch (e.key) {
        case "ArrowDown":
        case "PageDown":
          e.preventDefault();
          move(1);
          break;
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          move(-1);
          break;
        case " ":
          e.preventDefault();
          move(e.shiftKey ? -1 : 1);
          break;
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return;
      touchStartY = e.touches[0].clientY;
      touchActive = true;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!touchActive) return;
      touchActive = false;
      const delta = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(delta) < TOUCH_THRESHOLD) return;
      move(delta > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [move]);

  useEffect(
    () => () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    },
    []
  );

  return { state, advance, retreat, jumpTo, registerScrollEl };
}
