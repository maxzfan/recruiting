import {
  CalendarRange,
  Crosshair,
  PiggyBank,
  Send,
  Tent,
  type LucideIcon,
} from "lucide-react";

export const site = {
  name: "RecruitIQ",
  email: "partners@recruitiq.app",
  nav: [
    { label: "Product", href: "#product" },
    { label: "Case study", href: "#case-study" },
    { label: "Pricing", href: "#pricing" },
    { label: "Partners", href: "#partners" },
  ],
  legal: "Confidential & Proprietary. © 2026 DildayWilkey. All rights reserved.",
};

export type Feature = {
  icon: LucideIcon;
  title: string;
  blurb: string;
};

export const features: Feature[] = [
  {
    icon: CalendarRange,
    title: "Personalized Timeline",
    blurb:
      "What to do and when — a season-by-season plan from first film to signing day, built around your player.",
  },
  {
    icon: Crosshair,
    title: "Program Fit & Opportunity",
    blurb:
      "Where to focus — programs that match your player's level and actually need her position in her class.",
  },
  {
    icon: Tent,
    title: "ID Camp Intelligence",
    blurb:
      "Which camps are worth it — and which are revenue days dressed up as recruiting opportunities.",
  },
  {
    icon: Send,
    title: "Execution Toolkit",
    blurb:
      "Outreach emails, video guidance, and recruiting-platform know-how, ready to use the day you need them.",
  },
  {
    icon: PiggyBank,
    title: "Financial Planning",
    blurb:
      "Real cost estimates and scholarship reality — before the money leaves your account.",
  },
];

export const problemPoints = [
  {
    question: "Where does my player fit?",
    detail:
      "Honest answers about level are scattered across platforms, coaches, and hearsay — so most families guess.",
  },
  {
    question: "Which programs need her?",
    detail:
      "Rosters, graduation years, and position openings are out there. Nobody assembles them for you.",
  },
  {
    question: "What is worth paying for?",
    detail:
      "Camps, travel, showcases, services: $1,000–$10,000+ a year, much of it spent on hope.",
  },
];

export const caseStudy = {
  deliverables: [
    "A personalized recruiting timeline",
    "Target schools with real position openings",
    "Camp recommendations matched to her level",
    "Outreach templates and clear next steps",
  ],
  plan: [
    { when: "Week 1", action: "Fit profile built: level, position, academics, budget" },
    { when: "Week 2", action: "Target list: 14 programs with a center back need" },
    { when: "Month 1", action: "Film cut and first outreach wave to 8 coaches" },
    { when: "Month 2", action: "One ID camp booked — two skipped, $700 saved" },
    { when: "Month 3", action: "Follow-ups timed to each program's calendar" },
  ],
};

export const marketStats = [
  {
    value: "Millions",
    label: "of families navigate recruiting every year",
  },
  {
    value: "$1k–$10k+",
    label: "spent per family on camps, travel, and services",
  },
  {
    value: "Soccer first",
    label: "then every sport in a multi-billion dollar market",
  },
];

export const pricing = {
  price: "$15",
  cadence: "/month",
  range: "Plans run $10–$20 per month.",
  includes: [
    "The full decision engine — timeline, fit, camps, outreach, budget",
    "Premium tools as your player's journey deepens",
    "Built alongside our founding families",
  ],
};
