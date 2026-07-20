import { useEffect, useMemo, useRef } from "react";
import StarfieldCanvas, { type StarfieldHandle } from "./components/StarfieldCanvas";
import SiteHeader from "./components/SiteHeader";
import SectionNavigation from "./components/SectionNavigation";
import SceneStage from "./components/SceneStage";
import HeroScene from "./components/scenes/HeroScene";
import MissionScene from "./components/scenes/MissionScene";
import NumberScene, { NUMBER_A, NUMBER_B } from "./components/scenes/NumberScene";
import PartnersScene from "./components/scenes/PartnersScene";
import ProductsScene from "./components/scenes/ProductsScene";
import PressScene from "./components/scenes/PressScene";
import ContactsScene from "./components/scenes/ContactsScene";
import { useSceneMachine } from "./hooks/useSceneMachine";
import { usePreload } from "./hooks/usePreload";
import { useAmbientSound } from "./hooks/useAmbientSound";
import { useIsMobile, useReducedMotion } from "./hooks/useMedia";
import { NAV_ITEMS, SCENE_TO_NAV, type SceneId } from "./data/scenes";

// A readable label per scene for the screen-reader "speaker notes" region.
const SCENE_LABELS: Record<SceneId, string> = {
  hero: "Hero. AI startups at rocket speed.",
  mission: "Mission statement. We're Boiler Lab.",
  numberA: "20 plus million users of our products worldwide.",
  numberB: "Grew 2 products to 1 plus million monthly active users in 1 year.",
  partners: "Became essential on the AI market. Our partners.",
  products: "Products.",
  press: "Press about our products.",
  contactsArrival: "Let's fly to the Moon together.",
  contactsFinal: "Contacts. hello at boilerlab dot ai.",
};

export default function App() {
  const ready = usePreload();
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const { on: soundOn, toggle: toggleSound } = useAmbientSound();

  const starfieldRef = useRef<StarfieldHandle | null>(null);

  const { state, jumpTo, registerScrollEl } = useSceneMachine({
    onNavigate: () => starfieldRef.current?.warp(),
  });

  // Products sits on clean black — fade the starfield almost out there.
  const starfieldFade = state.scene === "products" ? 0.04 : 1;

  // Which bottom-nav item reads as active.
  const activeHash = SCENE_TO_NAV[state.scene] ?? "";

  // Keep the URL hash in sync without reloading.
  useEffect(() => {
    const item = NAV_ITEMS.find((n) => n.hash === activeHash);
    const newHash = item ? `#${item.hash}` : " ";
    if (item) {
      history.replaceState(null, "", newHash);
    } else if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  }, [activeHash]);

  // Honor an initial deep-link hash once fonts/images are ready.
  const didInitHash = useRef(false);
  useEffect(() => {
    if (!ready || didInitHash.current) return;
    didInitHash.current = true;
    const hash = location.hash.replace("#", "");
    const item = NAV_ITEMS.find((n) => n.hash === hash);
    if (item) jumpTo(item.target);
  }, [ready, jumpTo]);

  // Collapse the two contacts scenes into one stage layer so the moon persists
  // (the arrival→final change is handled inside ContactsScene, not by a swap).
  const stageKey: SceneId = state.scene === "contactsFinal" ? "contactsArrival" : state.scene;

  const renderScene = useMemo(
    () =>
      (key: SceneId) => {
        switch (key) {
          case "hero":
            return <HeroScene />;
          case "mission":
            return <MissionScene reducedMotion={reducedMotion} />;
          case "numberA":
            return <NumberScene stat={NUMBER_A} />;
          case "numberB":
            return <NumberScene stat={NUMBER_B} />;
          case "partners":
            return <PartnersScene reducedMotion={reducedMotion} />;
          case "products":
            return (
              <ProductsScene
                activeStep={state.productStep}
                direction={state.direction}
                isMobile={isMobile}
                registerScrollEl={registerScrollEl}
              />
            );
          case "press":
            return (
              <PressScene
                isMobile={isMobile}
                reducedMotion={reducedMotion}
                registerScrollEl={registerScrollEl}
              />
            );
          case "contactsArrival":
          case "contactsFinal":
            return (
              <ContactsScene final={state.scene === "contactsFinal"} reducedMotion={reducedMotion} />
            );
        }
      },
    [reducedMotion, isMobile, state.productStep, state.direction, state.scene, registerScrollEl]
  );

  return (
    <div className={`app-shell ${ready ? "ready" : ""}`}>
      <StarfieldCanvas ref={starfieldRef} fade={starfieldFade} reducedMotion={reducedMotion} />

      <SiteHeader soundOn={soundOn} onToggleSound={toggleSound} />

      <SceneStage
        scene={stageKey}
        direction={state.direction}
        reducedMotion={reducedMotion}
        renderScene={renderScene}
      />

      <SectionNavigation activeHash={activeHash} onJump={jumpTo} />

      {/* Offscreen live region announcing the active scene. */}
      <p className="sr-only" aria-live="polite" role="status">
        {SCENE_LABELS[state.scene]}
      </p>
    </div>
  );
}
