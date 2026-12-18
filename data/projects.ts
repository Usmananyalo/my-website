export type ProjectType = "Client project" | "Prototype";

export type Project = {
  name: string;
  type: ProjectType;
  description: string;
  tech: string[];
  link?: string;
  featured?: boolean;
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
  },
  {
    name: "DeeJas Diversia",
    type: "Client project",
    description:
      "A business website with online orders and a private dashboard to manage them.",
    tech: ["Next.js", "Tailwind CSS", "Supabase"],
    link: "https://deejas-diversia.vercel.app/",
  },
  {
    name: "Career Compass",
    type: "Prototype",
    description: "An AI career guide that compares career paths.",
    tech: ["Next.js", "Supabase", "OpenAI API"],
  },
];
