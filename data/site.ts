// The live address. Used for canonical links, Open Graph, the sitemap and robots.txt.
export const siteUrl = "https://usmananyalo.vercel.app";

export const siteName = "Usman Anyalo Usman";

/** Shorter name in the header, as in docs/home-design-v2.html. */
export const headerName = "Usman Anyalo";

/** Photos of the owner in public/images, without extension. */
export const photos = {
  /** Cut-out on the navy homepage banner. */
  cutout: { image: "usman-cutout", alt: "Usman Anyalo Usman" },
  /** Portrait at the top of /about. */
  portrait: { image: "usman-portrait", alt: "Portrait of Usman Anyalo Usman" },
};

/** Links in the header, in order. */
export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/ventures", label: "Ventures" },
  { href: "/research", label: "Research" },
  { href: "/achievements", label: "Achievements" },
  { href: "/contact", label: "Contact" },
];

export const pageDescriptions = {
  home: "Usman Anyalo Usman, software engineer and technology builder: full-stack software and AI products, NG First Tech, and research on how machine learning can detect phishing websites.",
  about:
    "Usman Anyalo Usman is a Nigerian software developer studying Computer Science in Malaysia, working mainly on full-stack and backend development.",
  projects:
    "Projects by Usman Anyalo Usman, including client work, prototypes and machine learning.",
  ventures:
    "Ventures by Usman Anyalo Usman: NG First Tech, a technology initiative, and Career Compass, an AI career guide prototype.",
  research:
    "Research by Usman Anyalo Usman on phishing website detection with feature selection and explainable machine learning, presented at ISBCE 2026.",
  experience: "Work and leadership experience of Usman Anyalo Usman.",
  achievements:
    "Research, certifications, activities and events of Usman Anyalo Usman.",
  contact:
    "Contact Usman Anyalo Usman about engineering roles, research collaboration, partnerships and client projects.",
};

export const pages = [
  "/",
  "/about",
  "/projects",
  "/ventures",
  "/research",
  "/experience",
  "/achievements",
  "/contact",
];
