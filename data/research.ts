export type InfoItem = {
  /** Small text above the title, e.g. the issuer or organiser. */
  label?: string;
  title: string;
  date?: string;
  detail?: string;
  /** Longer text shown below the detail. */
  description?: string;
  link?: { label: string; href: string };
  /** Certificate picture in public/, e.g. "/certificates/pcep.jpg". Hidden if the file is missing. */
  image?: { src: string; alt: string };
  /** Event photos in public/, shown small; a click opens the full picture. Missing files are skipped. */
  photos?: { src: string; alt: string }[];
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
