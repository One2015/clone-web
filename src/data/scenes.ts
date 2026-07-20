// Top-level scene identifiers for the state machine.
export type SceneId =
  | "hero"
  | "mission"
  | "numberA"
  | "numberB"
  | "partners"
  | "products"
  | "press"
  | "contactsArrival"
  | "contactsFinal";

// The linear order the deck advances through.
export const SCENE_ORDER: SceneId[] = [
  "hero",
  "mission",
  "numberA",
  "numberB",
  "partners",
  "products",
  "press",
  "contactsArrival",
  "contactsFinal",
];

// Bottom-navigation targets. Each maps to a top-level scene entry point.
export interface NavItem {
  label: string;
  target: SceneId;
  hash: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "MISSION", target: "mission", hash: "mission" },
  { label: "NUMBERS", target: "numberA", hash: "numbers" },
  { label: "PARTNERS", target: "partners", hash: "partners" },
  { label: "PRODUCTS", target: "products", hash: "products" },
  { label: "IN PRESS", target: "press", hash: "press" },
  { label: "CONTACTS", target: "contactsArrival", hash: "contacts" },
];

// Map any scene to the nav item that should read as active.
export const SCENE_TO_NAV: Partial<Record<SceneId, string>> = {
  mission: "mission",
  numberA: "numbers",
  numberB: "numbers",
  partners: "partners",
  products: "products",
  press: "press",
  contactsArrival: "contacts",
  contactsFinal: "contacts",
};
