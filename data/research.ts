export type InfoItem = {
  label: string;
  title: string;
  detail?: string;
};

export const research: InfoItem = {
  label: "Research",
  title:
    "Feature Selection and Explainable Machine Learning for Phishing Website Detection",
  detail: "Presented collaborative research at ISBCE 2026, October 2026.",
};

export const education: InfoItem = {
  label: "Education",
  title: "Bachelor of Computer Science",
  detail: "Albukhary International University. Expected December 2027.",
};

export const researchAndEducation: InfoItem[] = [research, education];
