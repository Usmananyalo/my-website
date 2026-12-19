export type SkillGroup = {
  name: string;
  /** Each shows its icon from components/TechIcon.tsx, if there is one. */
  items: string[];
};

export const techStackTitle = "Tech stack";

/** "Tech stack" on the homepage. */
export const skillGroups: SkillGroup[] = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
  { name: "Web", items: ["React", "Next.js", "Node.js", "Express", "Django", "Tailwind CSS"] },
  { name: "Data", items: ["PostgreSQL", "Prisma", "Supabase"] },
  { name: "AI", items: ["OpenAI API", "RAG", "Scikit-learn", "Pandas"] },
  { name: "Tools", items: ["Git", "GitHub Actions", "Docker", "Vercel"] },
];
