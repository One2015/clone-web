# Boiler Lab — cinematic scene-deck recreation

A high-fidelity, responsive recreation of the cinematic single-page site at
[boilerlab.ai](https://boilerlab.ai/), built with **React + TypeScript + Vite**
and custom CSS.

The experience is a fullscreen "space voyage": the viewport is fixed at
`100dvh`, the document never scrolls, and wheel / touch / keyboard / bottom-nav
input drives a discrete scene state machine through a sequence of scroll-choreographed
scenes over a persistent animated starfield.

## Running

```bash
npm install
npm run dev      # dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

> Fonts, the logo, product imagery, the moon, and partner logos are loaded from
> the original `boilerlab.ai` public URLs, so a network connection to that host
> is needed for the full visual. The layout, typography scale, and choreography
> degrade gracefully (fallback fonts / alt text) when those assets are blocked.

## Architecture

```
src/
  App.tsx                     wires everything together, hash sync, live region
  main.tsx
  index.css                   @font-face, design tokens, root shell, reduced-motion
  data/                       all content lives in arrays (no duplicated markup)
    scenes.ts                 scene order + bottom-nav mapping
    products.ts  partners.ts  press.ts  assets.ts
  hooks/
    useSceneMachine.ts        discrete scene state machine (wheel/key/touch/nav),
                              transition lock (~680ms cooldown), product sub-steps,
                              boundary-aware mobile scroll hand-off
    useAmbientSound.ts        off-by-default loop, ~400ms volume fade
    usePreload.ts             preload critical assets, then fade the UI in (no white flash)
    useMedia.ts               isMobile / prefers-reduced-motion
  components/
    StarfieldCanvas.tsx       fixed z-0 canvas: depth stars, warp streaks on
                              transition, faint constellations, parallax, DPR cap,
                              fades out for Products
    SiteHeader.tsx            centered logo + glass SOUND toggle (icon-only on mobile)
    SectionNavigation.tsx     fixed bottom nav; active label grows + lifts
    SceneStage.tsx            cross-mounts outgoing/incoming layers for the
                              ±22vh vertical transition (opacity crossfade when reduced)
    scenes/                   Hero / Mission / Number / Partners / Products / Press / Contacts
```

## Scene sequence

Hero → Mission → 20M users → 1M MAU → Partners → Products (8 internal steps) →
In Press → Contacts arrival → Contacts final (moon settles + typewriter details).

## Notes on fidelity

- **Starfield** stays alive across every scene, accelerates into radial warp
  streaks during transitions, and fades to near-black for Products.
- **Mission** reveals letter-by-letter while gigantic cropped words fly behind.
- **Partners** runs the staged reveal: copy lifts, a strip expands into a framed
  panel with corner handles, then a seamless 24s tripled-logo marquee.
- **Products** is a 3D perspective deck on desktop (faint neighbours behind the
  active card) and a vertically scrollable stack on mobile.
- **Press** cards orbit the heading and float independently on desktop; a clean
  full-width stack on mobile.
- **Contacts** raises and glows the moon, lets it occlude the title, then settles
  it and types the company details.
- `prefers-reduced-motion` swaps warps/long moves for quiet opacity fades and
  disables floating / moon rotation.

Press-card excerpts are original placeholder blurbs (the reference copy was not
reproduced); every link, logo, product, and address string matches the brief.
