import { degree, deansList } from "@/data/education";
import { homeExperience, leadership, shortDates } from "@/data/experience";
import { deejasCertificate } from "@/data/projects";
import { research } from "@/data/research";
import { siteName } from "@/data/site";
import { ngFirstTech } from "@/data/ventures";

// Text for the homepage (docs/home-design-v2.html). Facts such as dates, links
// and titles come from the other data files where they exist.

/** "May 2024" from "May 2024 – Present". */
const ngFirstTechStart = ngFirstTech.dates?.split(" – ")[0];

export const hero = {
  name: siteName,
  role: "Software Engineer & Technology Builder",
  text: `Computer Science student at ${degree.institution}. I build full-stack software and AI products for clients, research phishing detection, and founded ${ngFirstTech.name}.`,
  primary: { label: "View projects", href: "#projects" },
  secondary: { label: "Get in touch", href: "/contact" },
  photo: { src: "/images/usman-portrait.jpg", alt: "Portrait of Usman Anyalo Usman" },
};

/** The band of numbers below the first section. */
export const stats = [
  { value: "2", label: "client products live" },
  { value: "600+", label: "automated tests on UbuntuEducation" },
  { value: "1", label: "research paper presented" },
  { value: "97%", label: "PCEP Python exam score" },
];

/** A project as shown on the homepage or /about. `name` is its name in data/projects.ts. */
export type WorkEntry = {
  name: string;
  /** Shown instead of the name, if different. */
  title?: string;
  label: string;
  text: string;
};

/** A project card on the homepage. Picture and link come from data/projects.ts. */
export type HomeProject = WorkEntry & {
  /** Technologies shown, if fewer than the project's full list. */
  tech?: string[];
  /** Link label; the link goes to the project's site, or to /projects if it has none. */
  linkLabel: string;
};

const featuredProjectItems: HomeProject[] = [
  {
    name: "UbuntuEducation",
    label: "Contract, 2026",
    text: "An AI English-learning platform with chat, speech and an Android app. I handled most of the development.",
    tech: ["React", "Node.js", "PostgreSQL", "OpenAI API"],
    linkLabel: "Visit site",
  },
  {
    name: "DeeJas Diversia",
    label: "Freelance client",
    text: "A business website where customers send orders, with a private dashboard to manage them.",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    linkLabel: "Visit site",
  },
  {
    name: "Career Compass",
    label: "Personal project, prototype",
    text: "An AI career guide that compares career paths. Entered in the Career OS Hackathon 2026.",
    linkLabel: "View project",
  },
];

export const featuredProjects = {
  title: "Featured projects",
  link: { label: "View all projects", href: "/projects" },
  items: featuredProjectItems,
};

export const homeResearch = {
  title: "Research",
  paper: research.title,
  text: "Presented at ISBCE 2026 with co-author Leelavathi Rajamanickam.",
  link: { label: "Read about my research", href: "/research" },
  photo: { src: "/certificates/isbce-presenting-2.jpg", alt: "Usman presenting at ISBCE 2026" },
};

export const featuredCertificates = {
  title: "Featured certificates",
  link: { label: "View all achievements", href: "/achievements" },
  items: [
    {
      title: "Certificate of Appreciation",
      text: "DeeJas Diversia, for building their website",
      image: { src: deejasCertificate, alt: "DeeJas Diversia certificate of appreciation" },
      link: { label: "View certificate", href: deejasCertificate },
    },
    {
      title: "PCEP Certified Python Programmer",
      text: "Python Institute, October 2026",
      image: { src: "/certificates/pcep.jpg", alt: "PCEP certificate" },
      link: { label: "Verify credential", href: "https://verify.openedg.org/?id=C0du.Cw1u.EHVA" },
    },
    {
      title: "Google IT Support Professional",
      text: "Google and Coursera, August 2026",
      image: { src: "/certificates/google-it-support.jpg", alt: "Google IT Support certificate" },
      link: { label: "Verify credential", href: "https://coursera.org/verify/professional-cert/P9HUCK4AYZHY" },
    },
  ],
};

/** "UbuntuEducation, remote" from "UbuntuEducation (remote)". */
function organization(name: string) {
  return name.replace(/ \(([^)]*)\)$/, ", $1");
}

/** "Dec 2027" from "December 2027". */
function shortMonth(date: string) {
  return date.replace(/^(\w{3})\w* /, "$1 ");
}

export const homeExperienceSection = {
  title: "Experience and education",
  link: { label: "View full experience", href: "/experience" },
  rows: [
    ...[...homeExperience, leadership[0]].map((item) => ({
      title: item.role,
      text: organization(item.organization),
      dates: shortDates(item.dates),
    })),
    {
      title: degree.title,
      text: `${degree.institution}. Dean’s List, ${deansList.shortPeriod}.`,
      dates: `Expected ${shortMonth(degree.expected)}`,
    },
  ],
};

export const homeVentures = {
  title: ngFirstTech.name,
  text: `My technology initiative for software development, IT support and digital solutions, started in ${ngFirstTechStart}. In the long term, I want to build technology companies that solve practical problems, in Africa and beyond.`,
  link: { label: "Explore ventures", href: "/ventures" },
};

export const homeContact = {
  title: "Let’s work together",
};
