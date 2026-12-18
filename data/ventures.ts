import { work } from "@/data/experience";

// Add one entry to `ventures` to add it to the Ventures page. It appears
// under its type's group; groups with no entries are hidden.

export type VentureType = "initiative" | "startup" | "product" | "experiment";

export type Venture = {
  name: string;
  type: VentureType;
  role?: string;
  dates?: string;
  /** e.g. "Active", "Prototype". */
  status: string;
  summary: string;
  link?: { label: string; href: string };
  /** Picture in public/, e.g. "/images/venture.png". Hidden if the file is missing. */
  image?: { src: string; alt: string };
};

/** Group headings, in page order. */
export const ventureGroups: { type: VentureType; title: string; label: string }[] = [
  { type: "initiative", title: "Initiatives", label: "Initiative" },
  { type: "startup", title: "Startups", label: "Startup" },
  { type: "product", title: "Products", label: "Product" },
  { type: "experiment", title: "Experiments", label: "Product experiment" },
];

// Role and dates are shared with the Experience page.
const founder = work.find(
  (item) => item.role === "Founder" && item.organization.startsWith("NG First Tech"),
);

export const ngFirstTech: Venture = {
  name: "NG First Tech",
  type: "initiative",
  role: founder?.role,
  dates: founder?.dates,
  status: "Active",
  summary:
    "A technology initiative focused on software development, IT support and digital solutions. I work on web and software projects and coordinate requirements and technical delivery.",
};

export const ventures: Venture[] = [
  ngFirstTech,
  {
    name: "Career Compass",
    type: "experiment",
    status: "Prototype",
    summary: "An AI career guide, entered in the Career OS Hackathon 2026.",
  },
];

export const venturesPage = {
  intro:
    "I want to build technology companies that use software and AI to solve practical problems, in Africa and beyond. This page shows where that work stands today.",
  exploring: {
    title: "Areas I'm exploring",
    areas: [
      "AI tools for businesses",
      "Digital transformation",
      "Productivity software",
      "Wider access to opportunities and services",
    ],
    note: "I haven't committed to one problem yet. I want to build around needs I have validated.",
  },
};

/** NG First Tech on the homepage, in two lines. */
export const homeVenture = {
  venture: ngFirstTech,
  text: "A technology initiative focused on software development, IT support and digital solutions.",
  link: { label: "See ventures", href: "/ventures" },
};
