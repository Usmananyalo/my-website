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
  /** One photo shown beside the text (below it on phones), never enlarged. The card spans the full row. */
  feature?: { src: string; alt: string };
};

export const research: InfoItem = {
  label: "Research",
  title:
    "Feature Selection and Explainable Machine Learning for Phishing Website Detection: A Comparative Study of Classification Models",
  detail:
    "Paper presented at the International Social Business Conference and Exhibition (ISBCE 2026), Albukhary International University, 13–15 October 2026. Co-author: Leelavathi Rajamanickam.",
  feature: {
    src: "/certificates/isbce-presenting.jpg",
    alt: "Usman presenting his research at ISBCE 2026",
  },
  link: { label: "View certificate", href: "/certificates/isbce-2026.jpg" },
};

export const education: InfoItem = {
  label: "Education",
  title: "Bachelor of Computer Science",
  detail: "Albukhary International University. Expected December 2027.",
};

export const researchAndEducation: InfoItem[] = [research, education];
