export type SkillGroup = {
  name: string;
  items: string[];
};

/** "What I work with" on the homepage. */
export const skillGroups: SkillGroup[] = [
  { name: "Web", items: ["TypeScript", "React", "Next.js", "Node.js", "Express", "Tailwind CSS"] },
  { name: "Data", items: ["PostgreSQL", "Prisma", "Supabase"] },
  { name: "AI", items: ["OpenAI API", "RAG", "Python", "Scikit-learn"] },
  { name: "Tools", items: ["Docker", "GitHub Actions", "Git"] },
];
