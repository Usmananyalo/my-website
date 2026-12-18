export type ExperienceItem = {
  role: string;
  organization: string;
  dates?: string;
  description?: string;
  /** e.g. { label: "View certificate", href: "/certificates/file.jpg" } */
  link?: { label: string; href: string };
  showOnHome?: boolean;
};

export const work: ExperienceItem[] = [
  {
    role: "Freelance Software Developer",
    organization: "Remote",
    description: "Builds web applications and AI features for clients.",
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
  },
  {
    role: "Founder",
    organization: "NG First Tech (technology initiative)",
    dates: "May 2024 – Present",
    description: "Software development, IT support and digital solutions.",
  },
];

/** At most four jobs on the homepage. */
export const homeExperience = work.filter((item) => item.showOnHome !== false).slice(0, 4);

export const leadership: ExperienceItem[] = [
  {
    role: "Vice President of Membership",
    organization: "AIU Toastmasters",
    dates: "Jun 2026 – Present",
  },
  {
    role: "Developer and Exco of ICT",
    organization: "AIU Al-Qist Developer Team",
    description: "Helps build and maintain the club website.",
  },
  {
    role: "Community Outreach and Collaboration Committee Member",
    organization: "School of Computing and Informatics, AIU",
    dates: "Dec 2025 – Dec 2026",
  },
  {
    role: "Committee Member",
    organization: "Cybersecurity Week 2026, AIU",
    description: "Helped deliver the university's Cybersecurity Week.",
    link: {
      label: "View certificate",
      href: "/certificates/cybersecurity-week-committee-2026.jpg",
    },
  },
];
