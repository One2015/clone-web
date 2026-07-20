export interface Product {
  id: string;
  name: string;
  logo: string;
  tags: string[];
  headline: string;
  description: string;
  link: string;
  visual: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "sigma",
    name: "Sigma",
    logo: "https://boilerlab.ai/products/sigma-logo.png",
    tags: ["AI", "Mac App", "Mobile App"],
    headline: "First on market Private Agentic browser",
    description:
      "An AI-powered browser focused on fast, private, and secure web surfing with built-in personalized search. All AI features runs locally, ensuring sensitive data is never sent to external servers.",
    link: "https://sigmabrowser.com/",
    visual: "https://boilerlab.ai/_astro/sigma.DknsM7o3_22MgQI.webp",
  },
  {
    id: "atomic-mail",
    name: "Atomic Mail",
    logo: "https://boilerlab.ai/products/atomic-mail-logo.svg",
    tags: ["Private AI", "SaaS", "Mobile App"],
    headline: "Encrypted email you can trust",
    description:
      "A privacy-first email service with a free plan offering unlimited storage, encryption, and a clean interface. Paid plans add features like custom short addresses and anonymous “Hide My Mail” aliases.",
    link: "https://atomicmail.io/",
    visual: "https://boilerlab.ai/_astro/atomic-mail.BGaEg6r9_Z1trsKO.webp",
  },
  {
    id: "ai-ml-api",
    name: "AI / ML API",
    logo: "https://boilerlab.ai/products/aimlapi-logo.svg",
    tags: ["B2B", "AI", "SaaS", "Web App"],
    headline: "500+ models on single API",
    description:
      "A unified API platform that provides access to multiple AI/ML models (LLMs, images, embeddings, and more) through a single integration. It enables businesses to adopt new models quickly without maintaining their own ML infrastructure.",
    link: "https://aimlapi.com/",
    visual: "https://boilerlab.ai/_astro/ai-ml.CUUHfSXc_Z28bWVw.webp",
  },
  {
    id: "atomic-bot",
    name: "Atomic Bot",
    logo: "https://boilerlab.ai/products/atomicbot-logo.svg",
    tags: ["AI", "Mac App", "Windows App"],
    headline: "The fastest way to run OpenClaw & Hermes",
    description:
      "A one-click AI agent platform for automating real tasks across everyday tools. Users can run assistants locally or in the cloud to keep full control over privacy and workflows.",
    link: "https://atomicbot.ai/",
    visual: "https://boilerlab.ai/_astro/atomic-bot.Cmc4mfUC_9drf4.webp",
  },
  {
    id: "overchat",
    name: "Overchat",
    logo: "https://boilerlab.ai/products/overchat-logo.svg",
    tags: ["AI", "SaaS", "Mobile App", "Web App"],
    headline: "All-in-one AI superapp",
    description:
      "One subscription to access 50+ leading AI models — GPT, Claude, Gemini, DeepSeek, and more. Generate text, images, and videos without switching between apps. Packed with 200+ tools for writing, translation, coding, document analysis, and creative tasks. Free to start, no sign-up required.",
    link: "https://overchat.ai/",
    visual: "https://boilerlab.ai/_astro/overchat.C0DAE7ne_ZrIBbP.webp",
  },
  {
    id: "vixio",
    name: "Vixio",
    logo: "https://boilerlab.ai/products/vixio-logo.svg",
    tags: ["SaaS", "AI", "Mobile App"],
    headline: "Turn Any Photo or Video into Stunning AI Content",
    description:
      "Vixio is a simple app for creating AI-generated photos and videos using a growing library of effects and templates. Pick an effect, upload your content, and get a high-quality result in seconds — no editing skills needed.",
    link: "https://vixio.ai/",
    visual: "https://boilerlab.ai/_astro/vixio.Yf1hMZ1C_2eMs0l.webp",
  },
  {
    id: "docuchain",
    name: "DocuChain",
    logo: "https://boilerlab.ai/products/docuchain-logo.svg",
    tags: ["SaaS", "Documents"],
    headline: "Blockchain-based document signing",
    description:
      "A multichain document-signing service that uses blockchains to ensure legal validity and immutability without mandatory registration. It offers a simple, free signing flow with a transparent audit trail.",
    link: "https://www.docuchain.io/",
    visual: "https://boilerlab.ai/_astro/docuchain.DFpmpAo5_ZQswoV.webp",
  },
  {
    id: "atomic-chat",
    name: "Atomic Chat",
    logo: "https://boilerlab.ai/products/atomic-chat-logo.svg",
    tags: ["Private AI", "Mac App"],
    headline: "Private AI — Runs Locally on Your Device",
    description:
      "Atomic Chat is a free, open-source app that lets you run powerful AI models directly on your device. Pick from 1,000+ models, install them with one click, and start chatting right away — no subscriptions, no cloud, no data leaving your machine.",
    link: "https://atomic.chat/",
    visual: "https://boilerlab.ai/_astro/atomic-chat.CrAN92l1_Z1XyiFm.webp",
  },
];
