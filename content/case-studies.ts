import { work } from "@/lib/images";

/*
 * Case studies from real engagements. Facts and figures come from the Upwork
 * portfolio and contract history; quotes are word for word from the client's
 * Upwork review. Timelines are the contract dates. Images are the project's
 * own portfolio images from Upwork (see `work` in lib/images.ts).
 */
export type CaseStudy = {
  slug: string;
  title: string;
  outcome: string;
  /** Short headline result shown as a pill on cards. */
  result: string;
  client: string;
  industry: string;
  /** Service slugs from content/services.ts. */
  services: readonly string[];
  timeline: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: readonly string[];
  results: readonly { value: string; label: string }[];
  /** Word for word from the client's review, when there is one. */
  quote?: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "culture-shift-leadership-assessment",
    title: "A leadership assessment platform built from scratch for Culture Shift Advisors",
    outcome:
      "A multi-part leadership framework became a working online self-assessment platform for enterprise clients, delivered on schedule.",
    result: "1,027 hours, delivered on schedule",
    client: "Culture Shift Advisors",
    industry: "Leadership development",
    services: ["custom-software-development", "web-development"],
    timeline: "6 months full-time, then ongoing",
    image: work.cultureShift,
    imageAlt: "Leadership assessment platform showing self-assessment results scored by part",
    challenge:
      "Culture Shift Advisors, a US leadership-development company, had a multi-part leadership framework that lived on paper. Enterprise clients needed to take the assessments online and get scored results.",
    approach: [
      "Owned the build end to end, from requirements to launch, working full time for six months.",
      "Built multi-part assessments backed by an item catalog, with the scoring logic and database behind them.",
      "Wrote the Node.js and JavaScript back end and the user-facing front end, deployed on Replit and Vercel.",
      "Tracked progress weekly in ClickUp, then moved into ongoing maintenance and development on follow-on contracts.",
    ],
    results: [
      { value: "1,027", label: "Hours delivered" },
      { value: "6 months", label: "Full-time build, on schedule" },
      { value: "5.0★", label: "Upwork review" },
    ],
    quote:
      "He took our requirements for a complex, multi-part leadership assessment system and turned them into a working, reliable platform in Replit.",
  },
  {
    slug: "cardex-trading-card-app",
    title: "CARDEX: an AI trading card scanner, live on iOS and Android",
    outcome:
      "A cross-platform app that scans, identifies, and prices trading cards in seconds, published on both app stores.",
    result: "Live on iOS and Android, 1K+ installs",
    client: "CARDEX",
    industry: "Consumer apps and marketplaces",
    services: ["mobile-app-development", "saas-development"],
    timeline: "Feb – May 2026 (MVP phase 1)",
    image: work.cardex,
    imageAlt: "CARDEX app screens scanning and pricing trading cards",
    challenge:
      "Collectors value cards by searching several price sites by hand. CARDEX wanted an app that recognises a card from the camera and prices it instantly, plus a marketplace that connects collectors.",
    approach: [
      "On-device AI camera scanning, including bulk scans of up to 100 photos with multi-card detection.",
      "Live pricing from TCGPlayer, PriceCharting, and eBay APIs, with PSA, BGS, and CGC graded values.",
      "Portfolio tracking with price-history charts in 30+ currencies, and in-app subscriptions.",
      "A React and Supabase marketplace for card bounties, live pricing, and location-based matching between collectors.",
    ],
    results: [
      { value: "1K+", label: "Installs on iOS and Android" },
      { value: "100", label: "Photos per bulk scan" },
      { value: "30+", label: "Currencies supported" },
    ],
    quote:
      "He has been an integral part of building my project and I would highly recommend hiring him!",
  },
  {
    slug: "irevise-edtech-saas",
    title: "iRevise: running a live EdTech SaaS end to end",
    outcome:
      "Full ownership of a revision platform for students, from Stripe subscriptions to infrastructure, with more than half of new users choosing a paid plan.",
    result: "56%+ of new users convert to paid",
    client: "iRevise",
    industry: "Education (EdTech)",
    services: ["saas-development", "devops-cloud"],
    timeline: "Sep 2024 – Jul 2026",
    image: work.irevise,
    imageAlt: "The iRevise study hub home page",
    challenge:
      "iRevise serves students with revision notes, past exam papers, MCQs, and tutorial videos. It needed one developer to own the product, fix what was fragile, and keep shipping.",
    approach: [
      "Implemented Stripe subscription plans with plan-based access control.",
      "Designed the PostgreSQL database architecture and moved slow work into Sidekiq background jobs.",
      "Migrated hosting from Heroku to Hetzner and took over all infrastructure and DevOps.",
      "Automated email workflows with Zapier, and fixed bugs and built features on own initiative.",
    ],
    results: [
      { value: "56%+", label: "New users converting to paid" },
      { value: "30%", label: "Faster background task execution" },
      { value: "22 months", label: "Continuous engagement" },
    ],
    quote:
      "He took full ownership of the project rather than just executing tickets — fixing existing bugs and building new functionality on his own initiative.",
  },
  {
    slug: "bodygood-telehealth",
    title: "BodyGood: a telehealth platform from patient intake to refills",
    outcome:
      "End-to-end virtual care for a healthcare brand: intake, clinical review, insurance, pharmacy, payments, and automated patient communication.",
    result: "Full patient journey, intake to refill",
    client: "Body Good Studio",
    industry: "Healthcare",
    services: ["saas-development", "ai-automations"],
    timeline: "May 2025 – Jan 2026",
    image: work.bodygood,
    imageAlt: "The Body Good Studio website",
    challenge:
      "Body Good Studio runs physician-led GLP-1 care online. Every step of the patient journey, from intake to monthly refills, had to work digitally and hand off cleanly between patients, clinicians, insurers, and pharmacies.",
    approach: [
      "Built patient onboarding and medical intake workflows.",
      "Built treatment, subscription, payment, and refill workflows.",
      "Integrated insurance and benefits checks with pharmacy operations.",
      "Automated patient messaging and follow-ups with n8n and the OpenAI API, alongside clinician review tools.",
    ],
    results: [
      { value: "End to end", label: "Intake, review, pharmacy, and refills" },
      { value: "n8n + OpenAI", label: "Patient communication automation" },
      { value: "8 months", label: "Engagement" },
    ],
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
