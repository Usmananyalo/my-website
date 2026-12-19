export type InfoItem = {
  /** Small text above the title, e.g. the issuer or organiser. */
  label?: string;
  title: string;
  date?: string;
  detail?: string;
  /** Longer text shown below the detail. */
  description?: string;
  link?: { label: string; href: string };
  /** A second action, such as an online credential verification link. */
  secondaryLink?: { label: string; href: string };
  /** Certificate picture in public/, e.g. "/certificates/pcep.jpg". Hidden if the file is missing. */
  image?: { src: string; alt: string };
  /** Event photos in public/, shown small; a click opens the full picture. Missing files are skipped. */
  photos?: { src: string; alt: string }[];
  /** Pictures in public/ shown side by side at the same height (stacked on phones), never cropped. Missing files are skipped. */
  pictures?: { src: string; alt: string }[];
  /** One photo shown beside the text (below it on phones), never enlarged. The card spans the full row. */
  feature?: { src: string; alt: string };
};

export const research: InfoItem = {
  label: "Research",
  title:
    "Feature Selection and Explainable Machine Learning for Phishing Website Detection: A Comparative Study of Classification Models",
  date: "13–15 October 2026",
  detail:
    "Paper presented at the International Social Business Conference and Exhibition (ISBCE 2026), Albukhary International University. Co-author: Leelavathi Rajamanickam.",
  description:
    "The study compares classification models for detecting phishing websites, using feature selection and explainable machine learning.",
  feature: {
    src: "/certificates/isbce-presenting.jpg",
    alt: "Usman presenting his research at ISBCE 2026",
  },
  link: { label: "View certificate", href: "/certificates/isbce-2026.jpg" },
};

export const researchPage = {
  title: "Research",
  paperTitle: "Paper",
  project: {
    title: "Machine learning project",
    /** Name in data/projects.ts. */
    projectName: "NBA Rookie Career Prediction",
    text: "Compared Logistic Regression (72.01% test accuracy) and a Decision Tree (69.03%) on 1,340 player records.",
  },
  interests: {
    title: "Interests",
    items: ["Explainable AI", "Cybersecurity", "Applied machine learning"],
  },
};

export const homeResearchLink = { label: "See research", href: "/research" };
