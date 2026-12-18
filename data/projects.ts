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
  /** Phone-width screen in public/images, without extension. Shown as a phone on a navy panel instead of `image`. */
  phoneScreen?: string;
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
    phoneScreen: "ubuntueducation-app",
  },
  {
    name: "DeeJas Diversia",
    type: "Client project",
    description:
      "A business website with online orders and a private dashboard to manage them.",
    group: "main",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    link: "https://deejas-diversia.vercel.app/",
    image: "deejas",
    imageAlt: "Screenshot of the DeeJas Diversia website",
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
  {
    name: "AI-Based Smart Printing Management System",
    type: "Academic group project · Planned, awaiting approval",
    description:
      "System design and planning for print tracking, paper forecasting and waste reduction.",
    group: "planned",
  },
];

export const homeProjects = projects
  .filter((project) => project.group === "main")
  .slice(0, 3);
