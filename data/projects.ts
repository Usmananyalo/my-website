export type ProjectGroup = "main" | "more" | "planned";

export type Project = {
  name: string;
  /** Short label shown above the name, e.g. "Client project". */
  type: string;
  description: string;
  group: ProjectGroup;
  tech?: string[];
  link?: string;
  featured?: boolean;
  /** File name in public/images, without extension. */
  image?: string;
  imageAlt?: string;
  /** Tailwind background class behind `image` in a card, if not the light panel. */
  imageBackground?: string;
  /** Phone screens in public/images (file name without extension), shown side by side on a navy panel instead of `image`. */
  phoneScreens?: { image: string; alt: string }[];
  /** Recognition from the client: a short line (shown on /projects) and the certificate picture in public/. */
  recognition?: { text: string; certificate: string };
};

/** Label of the link to a client's certificate, on /projects and the homepage. */
export const clientCertificateLabel = "View client certificate";

/** DeeJas Diversia's Certificate of Appreciation. Also listed on /achievements. */
export const deejasCertificate = "/certificates/deejas-appreciation.jpg";

export const projectGroups: { id: ProjectGroup; title: string }[] = [
  { id: "main", title: "Selected projects" },
  { id: "more", title: "More projects" },
  { id: "planned", title: "In progress and planned" },
];

export const projects: Project[] = [
  {
    name: "UbuntuEducation",
    type: "Client project",
    description:
      "An AI English-learning platform with chat, speech and an Android app. I handled most of the development, with more than 600 automated tests.",
    group: "main",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "OpenAI API"],
    link: "https://ubuntueducation.onrender.com/home",
    featured: true,
    image: "ubuntueducation",
    imageAlt: "Screenshot of the UbuntuEducation platform",
    phoneScreens: [
      { image: "ubuntueducation-app", alt: "UbuntuEducation home screen" },
      { image: "ubuntueducation-words", alt: "UbuntuEducation vocabulary screen" },
    ],
  },
  {
    name: "DeeJas Diversia",
    type: "Client project",
    description:
      "A business website with online orders and a private dashboard to manage them.",
    group: "main",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
    link: "https://deejas-diversia.vercel.app/",
    image: "deejas",
    imageAlt: "DeeJas Diversia website home page",
    imageBackground: "bg-deejas",
    recognition: {
      text: "Recognised by the client for the design, development and deployment of the website.",
      certificate: deejasCertificate,
    },
  },
  {
    name: "Career Compass",
    type: "Prototype",
    description: "An AI career guide that compares career paths.",
    group: "main",
    tech: ["Next.js", "Supabase", "OpenAI API"],
    image: "career-compass",
    imageAlt: "Screenshot of the Career Compass prototype",
  },
  {
    name: "NBA Rookie Career Prediction",
    type: "Individual project",
    description:
      "A machine learning model that predicts whether a rookie's career will last five years. 72% test accuracy.",
    group: "main",
    tech: ["Python", "Pandas", "Scikit-learn"],
    image: "nba-rookie-career-prediction",
    imageAlt: "Screenshot of the NBA Rookie Career Prediction project",
  },
  {
    name: "AI-Based Smart Printing Management and Paper Waste Reduction System",
    type: "Prototype, group project",
    description:
      "A working prototype with a student quota dashboard, admin analytics, usage forecasting, unusual-usage alerts and rule-based waste-reduction tips, built with sample data and not connected to a real print server. AIU Software Engineering group project (Group 18) with Sabahudin Shinwari and Barakat Bukola Alli. I built the system.",
    group: "main",
    tech: ["Python", "Django", "PostgreSQL", "Scikit-learn", "Docker"],
  },
  {
    name: "Library Management System",
    type: "Academic project",
    description:
      "A Java application for managing books, users, borrowing, reservations and fines.",
    group: "more",
  },
  {
    name: "AI-Powered IT Support and Asset Management System",
    type: "In progress",
    description: "Support requests, troubleshooting and asset tracking.",
    group: "planned",
  },
];

/** Finds a project by name; fails the build if it is missing. */
export function getProject(name: string): Project {
  const project = projects.find((item) => item.name === name);
  if (!project) throw new Error(`Project not found in data/projects.ts: ${name}`);
  return project;
}
