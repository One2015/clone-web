import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Direction } from "../hooks/useSceneMachine";
import type { SceneId } from "../data/scenes";
import styles from "./SceneStage.module.css";

const DURATION = 1180 + 120; // animation + incoming delay

interface Layer {
  id: number;
  scene: SceneId;
  phase: "idle" | "in" | "out";
  dir: Direction;
}

interface Props {
  scene: SceneId;
  direction: Direction;
  reducedMotion: boolean;
  renderScene: (scene: SceneId) => ReactNode;
}

// Keeps the outgoing and incoming scenes mounted until the animation completes,
// so top-level transitions never flash.
export default function SceneStage({ scene, direction, reducedMotion, renderScene }: Props) {
  const idRef = useRef(0);
  const [layers, setLayers] = useState<Layer[]>(() => [
    { id: 0, scene, phase: "idle", dir: direction },
  ]);
  const prevSceneRef = useRef(scene);

  useEffect(() => {
    if (scene === prevSceneRef.current) return;
    prevSceneRef.current = scene;
    idRef.current += 1;
    const newId = idRef.current;

    setLayers((prev) => [
      ...prev.map((l) => ({ ...l, phase: "out" as const, dir: direction })),
      { id: newId, scene, phase: "in" as const, dir: direction },
    ]);

    const t = window.setTimeout(() => {
      setLayers([{ id: newId, scene, phase: "idle", dir: direction }]);
    }, DURATION);
    return () => window.clearTimeout(t);
  }, [scene, direction]);

  const layerClass = (l: Layer) => {
    if (l.phase === "idle") return styles.layer;
    const fwd = l.dir === 1;
    if (l.phase === "in") return `${styles.layer} ${fwd ? styles.inFwd : styles.inBack}`;
    return `${styles.layer} ${fwd ? styles.outFwd : styles.outBack}`;
  };

  return (
    <div className={`${styles.stage} ${reducedMotion ? styles.reduced : ""}`}>
      {layers.map((l) => (
        <div key={l.id} className={layerClass(l)} aria-hidden={l.phase === "out" ? true : undefined}>
          {renderScene(l.scene)}
        </div>
      ))}
    </div>
  );
}
