export type ProjectType = "Client project" | "Prototype" | "Individual project";

export type Project = {
  name: string;
  type: ProjectType;
  description: string;
  tech: string[];
  link?: string;
  featured?: boolean;
  /** File name in public/images, without extension. */
  image: string;
  imageAlt: string;
};

export const projects: Project[] = [
  {
    name: "UbuntuEducation",
    type: "Client project",
    description:
      "An AI English-learning platform with chat, speech and an Android app. I handled most of the development, with more than 600 automated tests.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL", "OpenAI API"],
    link: "https://ubuntueducation.onrender.com/home",
    featured: true,
    image: "ubuntueducation",
    imageAlt: "Screenshot of the UbuntuEducation platform",
  },
  {
    name: "DeeJas Diversia",
    type: "Client project",
    description:
      "A business website with online orders and a private dashboard to manage them.",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    link: "https://deejas-diversia.vercel.app/",
    image: "deejas-diversia",
    imageAlt: "Screenshot of the DeeJas Diversia website",
  },
  {
    name: "Career Compass",
    type: "Prototype",
    description: "An AI career guide that compares career paths.",
    tech: ["Next.js", "Supabase", "OpenAI API"],
    image: "career-compass",
    imageAlt: "Screenshot of the Career Compass prototype",
  },
  {
    name: "NBA Rookie Career Prediction",
    type: "Individual project",
    description:
      "A machine learning model that predicts whether a rookie's career will last five years. 72% test accuracy.",
    tech: ["Python", "Pandas", "Scikit-learn"],
    image: "nba-rookie-career-prediction",
    imageAlt: "Screenshot of the NBA Rookie Career Prediction project",
  },
];

export const homeProjects = projects.slice(0, 3);
