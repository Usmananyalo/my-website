import type { ExperienceItem } from "@/data/experience";
import type { InfoItem } from "@/data/research";

// Education and academic awards. The homepage, /about, /experience and
// /achievements all read from here.

export const degree = {
  title: "Bachelor of Computer Science",
  institution: "Albukhary International University",
  expected: "December 2027",
};

export const deansList = {
  title: "Dean's List Award",
  institution: "Albukhary International University",
  period: "Semester 3, Academic Session 2025/2026",
  /** Shorter form, for the homepage. */
  shortPeriod: "Semester 3, 2025/2026",
};

/** Dean's List as an achievement. */
export const deansListAchievement: InfoItem = {
  label: deansList.institution,
  title: deansList.title,
  detail: `${deansList.period}.`,
};

/** Education on /experience. */
export const educationItems: ExperienceItem[] = [
  { role: degree.title, organization: degree.institution, dates: `Expected ${degree.expected}` },
  { role: deansList.title, organization: deansList.institution, dates: deansList.period },
];
