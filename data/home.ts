import { degree, deansList } from "@/data/education";
import { findRole, homeExperience, shortDates, shortOrganization, work } from "@/data/experience";
import { research } from "@/data/research";
import { ngFirstTech } from "@/data/ventures";

// Text for the homepage (docs/home-design.html). Facts such as dates, links
// and technologies come from the other data files.

const ubuntu = findRole(work, "Software Engineer (Contract)", "UbuntuEducation (remote)");

/** "May 2024" from "May 2024 – Present". */
const ngFirstTechStart = ngFirstTech.dates?.split(" – ")[0];

export const hero = {
  /** One line each. */
  heading: ["Software Engineer", "& Technology Builder"],
  text: `I'm Usman Anyalo Usman. I build full-stack software and AI products, run ${ngFirstTech.name}, a technology initiative, and research how machine learning can detect phishing websites.`,
  primary: { label: "See my work", href: "#work" },
  secondary: { label: "Get in touch", href: "/contact" },
};

/** A project as shown on the homepage or /about. `name` is its name in data/projects.ts. */
export type WorkEntry = {
  name: string;
  /** Shown instead of the name, if different. */
  title?: string;
  label: string;
  text: string;
};

export const selectedWork = {
  title: "Selected work",
  /** With pictures, alternating sides. */
  featured: [
    {
      name: "UbuntuEducation",
      label: `Contract, ${ubuntu.dates}`,
      text: "An AI English-learning platform for web and Android. I handled most of the development, from the interface to the database, with more than 600 automated tests.",
    },
    {
      name: "DeeJas Diversia",
      label: "Freelance client project",
      text: "A business website where customers send orders, with a private dashboard to manage them. The client recognised the work with a signed certificate.",
    },
  ] satisfies WorkEntry[],
  /** Text-only rows below. */
  more: [
    {
      name: "Career Compass",
      label: "Personal project, prototype",
      text: "An AI career guide that compares career paths and gives personal advice. Entered in the Career OS Hackathon 2026.",
    },
    {
      name: "NBA Rookie Career Prediction",
      title: "NBA rookie career prediction",
      label: "Machine learning project",
      text: "A model that predicts whether a rookie’s career will last five years, with 72% test accuracy.",
    },
  ] satisfies WorkEntry[],
  link: { label: "See all projects", href: "/projects" },
};

export const homeVentures = {
  title: "Ventures",
  meta: `${ngFirstTech.name}, founder since ${ngFirstTechStart}`,
  lead: `${ngFirstTech.name} is my technology initiative for software development, IT support and digital solutions.`,
  text: "It is the start of a longer goal: building technology companies that solve practical problems, in Africa and beyond.",
  link: { label: "Explore ventures", href: "/ventures" },
};

export const homeResearch = {
  title: "Research",
  paper: research.title,
  text: "Presented at ISBCE 2026, Albukhary International University, with co-author Leelavathi Rajamanickam.",
  link: { label: "Read about my research", href: "/research" },
  photo: { src: "/certificates/isbce-presenting-2.jpg", alt: "Usman presenting at ISBCE 2026" },
};

export const skillsTitle = "What I work with";

export const homeExperienceSection = {
  title: "Experience and education",
  link: { label: "See full experience", href: "/experience" },
  rows: [
    ...homeExperience.map((item) => ({
      title: item.role,
      text: `${shortOrganization(item)}, ${shortDates(item.dates)}`,
    })),
    {
      title: degree.title,
      text: `${degree.institution}, expected ${degree.expected}. Dean’s List, ${deansList.shortPeriod}.`,
    },
  ],
};
