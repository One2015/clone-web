import { PRODUCTS } from "./products";
import { PARTNERS } from "./partners";

export const LOGO_SRC = "https://boilerlab.ai/boiler-lab-logo.svg";
export const MOON_SRC = "https://boilerlab.ai/_astro/full-moon.DpHqaEQa_ZH08hB.webp";
export const AMBIENT_SRC = "https://boilerlab.ai/_astro/ambient.CueH3M_d.mp3";

// Images to preload before fading the interface in. Product visuals + logo + moon.
export const PRELOAD_IMAGES: string[] = [
  LOGO_SRC,
  MOON_SRC,
  ...PRODUCTS.map((p) => p.visual),
  ...PRODUCTS.map((p) => p.logo),
  ...PARTNERS.map((p) => p.logo),
];
