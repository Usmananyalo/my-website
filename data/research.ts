/**
 * A picture in public/, shown in a 4:3 frame. A certificate shows whole; a
 * photo fills the frame, with `focus` (CSS object-position) keeping faces in view.
 */
export type InfoPicture = {
  src: string;
  alt: string;
  kind: "certificate" | "photo";
  /** e.g. "50% 25%". Centre by default. */
  focus?: string;
};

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
  /** The first is shown large, the rest small below it. Missing files are skipped. */
  pictures?: InfoPicture[];
};

/** Photo of the ISBCE 2026 presentation. */
export const researchPhoto: InfoPicture = {
  src: "/certificates/isbce-presenting.jpg",
  alt: "Usman presenting his research at ISBCE 2026",
  kind: "photo",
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
  pictures: [
    researchPhoto,
    {
      src: "/certificates/isbce-2026.jpg",
      alt: "ISBCE 2026 Certificate of Presentation for Usman Anyalo Usman and Leelavathi Rajamanickam",
      kind: "certificate",
    },
  ],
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
