export type ExperienceItem = {
  role: string;
  organization: string;
  dates?: string;
  description?: string;
  /** A file in public/ or a page, e.g. { label: "View certificate", href: "/certificates/file.jpg" } */
  link?: { label: string; href: string };
  /** A photo in public/, shown as a preview beside the text (below it on phones). Hidden if the file is missing. */
  photo?: { src: string; alt: string };
  showOnHome?: boolean;
};

export const work: ExperienceItem[] = [
  {
    role: "Software Engineer (Contract)",
    organization: "UbuntuEducation (remote)",
    dates: "May 2026 – Dec 2026",
    description:
      "Handled most of the development of an AI English-learning platform for web and Android, including AI chat, speech, the backend and more than 600 automated tests.",
    link: { label: "See projects", href: "/projects" },
  },
  {
    role: "Freelance Software Developer",
    organization: "Remote",
    description:
      "Hired directly by clients to build web applications. Delivered the DeeJas Diversia website, with online orders and a private dashboard.",
    link: { label: "See projects", href: "/projects" },
    showOnHome: false,
  },
  {
    role: "Full-Stack Development Intern",
    organization: "CodeAlpha",
    dates: "Jul – Aug 2026",
    description:
      "Project work with Django, HTML, CSS and JavaScript, including databases and authentication.",
  },
  {
    role: "Full-Stack Development Intern",
    organization: "Decodelabs (remote)",
    dates: "Jul – Aug 2026",
    description: "Assigned development tasks in a remote team programme.",
  },
  {
    role: "Student Lab Assistant",
    organization: "Albukhary International University",
    dates: "Mar – Jun 2026",
    description: "Supported students at the Learning Enhancement Centre.",
    showOnHome: false,
  },
  {
    role: "Founder",
    organization: "NG First Tech (technology initiative)",
    dates: "May 2024 – Present",
    description: "Software development, IT support and digital solutions.",
  },
];

/** At most three jobs on the homepage, in the order of `work`. */
export const homeExperience = work.filter((item) => item.showOnHome !== false).slice(0, 3);

/** Finds a role; fails the build if it is missing. */
export function findRole(list: ExperienceItem[], role: string, organization: string) {
  const found = list.find((item) => item.role === role && item.organization === organization);
  if (!found) throw new Error(`Role not found in data/experience.ts: ${role}, ${organization}`);
  return found;
}

/** "May 2026 – Dec 2026" becomes "May – Dec 2026" when both ends share a year. */
export function shortDates(dates = "") {
  const match = dates.match(/^(\w+) (\d{4}) – (\w+) (\d{4})$/);
  if (match && match[2] === match[4]) return `${match[1]} – ${match[3]} ${match[4]}`;
  return dates;
}

/** Organisation without notes such as "(remote)". */
export function shortOrganization(item: ExperienceItem) {
  return item.organization.replace(/ \([^)]*\)$/, "");
}

// Newest first; items without dates last.
export const leadership: ExperienceItem[] = [
  {
    role: "Vice President of Membership",
    organization: "AIU Toastmasters",
    dates: "Jun 2026 – Present",
  },
  {
    role: "EXCO Member, Community Outreach and Collaboration",
    organization: "School of Computing and Informatics Committee, AIU",
    dates: "Dec 2025 – Dec 2026",
    photo: {
      src: "/certificates/sci-exco-award-2026.jpg",
      alt: "Usman receiving his EXCO certificate at AIU",
    },
    link: {
      label: "View certificate",
      href: "/certificates/sci-exco-award-2026.jpg",
    },
  },
  {
    role: "Developer and Exco of ICT",
    organization: "AIU Al-Qur'an and Islamic Club (Al-Qisc)",
    dates: "Nov 2025 – Dec 2026",
    description: "Helps build and maintain the club website.",
  },
  {
    role: "Committee Member",
    organization: "AIU Iftar Gathering 2026",
    link: {
      label: "View certificate",
      href: "/certificates/aiu-iftar-committee-2026.jpg",
    },
    photo: {
      src: "/certificates/aiu-iftar-committee-2026.jpg",
      alt: "AIU Iftar Gathering 2026 committee certificate presented to Usman Anyalo Usman",
    },
  },
  {
    role: "Committee Member",
    organization: "Cybersecurity Week 2026, AIU",
    description: "Helped deliver the university's Cybersecurity Week.",
    link: {
      label: "View certificate",
      href: "/certificates/cybersecurity-week-committee-2026.jpg",
    },
    photo: {
      src: "/certificates/cybersecurity-week-committee-2026.jpg",
      alt: "Cybersecurity Week 2026 committee certificate of appreciation for Usman Anyalo Usman at AIU",
    },
  },
  {
    role: "Committee Member",
    organization: "Kedah Maker Fair (KMF) 2026, AIU",
    description:
      "Received a Certificate of Appreciation for helping to organise and run the event.",
    link: {
      label: "View certificate",
      href: "/certificates/kedah-maker-fair-2026.jpg",
    },
    photo: {
      src: "/certificates/kedah-maker-fair-2026.jpg",
      alt: "Usman receiving his Kedah Maker Fair 2026 certificate at AIU",
    },
  },
];
