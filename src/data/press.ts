export interface PressCard {
  name: string;
  handle: string;
  excerpt: string;
  link: string;
  // Desktop orbital placement
  left: string;
  top: string;
  width: string;
  rotate: string;
  z: number;
  duration: string;
  delay: string;
}

// Placement variables mirror the reference's floating layout.
export const PRESS_CARDS: PressCard[] = [
  {
    name: "Movez",
    handle: "@0xMovez",
    excerpt:
      "Boiler Lab keeps shipping privacy-first AI products that actually run locally — a rare thing in a cloud-everything market.",
    link: "https://x.com/0xMovez",
    left: "29.2%",
    top: "22%",
    width: "15.25rem",
    rotate: "-0.25deg",
    z: 4,
    duration: "7.8s",
    delay: "-1.6s",
  },
  {
    name: "kaize",
    handle: "@0x_kaize",
    excerpt:
      "Tried Sigma this week. A genuinely private agentic browser where the AI stays on-device — this is the direction the whole space should go.",
    link: "https://x.com/0x_kaize",
    left: "64.9%",
    top: "22.5%",
    width: "18.25rem",
    rotate: "0.25deg",
    z: 5,
    duration: "8.6s",
    delay: "-3.2s",
  },
  {
    name: "kyt dotson",
    handle: "@kit_dotson",
    excerpt:
      "The team behind AI/ML API is quietly solving the model-fragmentation problem for businesses: 500+ models behind one integration.",
    link: "https://x.com/kit_dotson",
    left: "16.7%",
    top: "39.8%",
    width: "20rem",
    rotate: "-0.2deg",
    z: 3,
    duration: "9.2s",
    delay: "-4.7s",
  },
  {
    name: "einpresswire",
    handle: "@ein_presswire",
    excerpt:
      "Boiler Lab expands its B2B AI ecosystem, growing two products past a million monthly active users inside a single year.",
    link: "https://x.com/ein_presswire",
    left: "83.4%",
    top: "33.7%",
    width: "18.6875rem",
    rotate: "0.12deg",
    z: 2,
    duration: "8.9s",
    delay: "-2.1s",
  },
  {
    name: "Peter Steinberger",
    handle: "@steipete",
    excerpt:
      "Atomic Bot makes running local agents almost trivial. One click and you have OpenClaw or Hermes automating real work — impressive craft.",
    link: "https://x.com/steipete",
    left: "24.2%",
    top: "73.2%",
    width: "21.5rem",
    rotate: "-0.2deg",
    z: 4,
    duration: "10s",
    delay: "-5.4s",
  },
  {
    name: "skywork",
    handle: "@skywork_ai",
    excerpt:
      "Overchat bundling 50+ models and 200+ tools into one superapp is a smart bet on how mainstream users will actually adopt AI.",
    link: "https://x.com/skywork_ai",
    left: "61.9%",
    top: "71.2%",
    width: "25.875rem",
    rotate: "-0.05deg",
    z: 3,
    duration: "9.6s",
    delay: "-6.8s",
  },
  {
    name: "0xRicker",
    handle: "@0xRicker",
    excerpt:
      "Encrypted mail, on-device chat, private browsing — Boiler Lab is building the privacy stack the next billion users will want.",
    link: "https://x.com/0xRicker",
    left: "83.3%",
    top: "77.4%",
    width: "19rem",
    rotate: "0.15deg",
    z: 6,
    duration: "7.4s",
    delay: "-0.8s",
  },
];
