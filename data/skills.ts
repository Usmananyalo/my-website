export type SkillGroup = {
  name: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java"] },
  { name: "Web", items: ["React", "Next.js", "Node.js", "Express", "Tailwind CSS"] },
  { name: "Data", items: ["PostgreSQL", "Prisma", "Supabase"] },
  { name: "AI", items: ["OpenAI API", "RAG", "Scikit-learn"] },
  { name: "Tools", items: ["Docker", "GitHub Actions", "Git"] },
];
