import { leadership as allLeadership } from "@/data/experience";
import { deansList, degree } from "@/data/education";
import { projects } from "@/data/projects";
import { research } from "@/data/research";

// Text for the About page. Leadership roles come from data/experience.ts.

export const intro = {
  heading: "I build software, and I want to build the companies behind it.",
  text: "I'm Usman Anyalo Usman, a Nigerian software developer studying Computer Science in Malaysia. I work mainly on full-stack and backend development, and I add AI where it makes a product more useful.",
};

export type AboutRow = {
  id: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
};

/** Small project pictures under "What I build", from data/projects.ts. */
export const buildProjects = ["UbuntuEducation", "DeeJas Diversia"]
  .map((name) => projects.find((project) => project.name === name))
  .filter((project) => project !== undefined);

/** Photo beside "What I'm exploring": the ISBCE 2026 presentation. */
export const exploringPhoto = research.feature;

export const build: AboutRow = {
  id: "build",
  title: "What I build",
  text: "For a client, I handled most of the development of UbuntuEducation, an AI English-learning platform with chat, speech, an Android version and more than 600 automated tests. I also built DeeJas Diversia's website, where customers send orders and the business manages them from a private dashboard.",
  link: { label: "See projects", href: "/projects" },
};

export const exploring: AboutRow = {
  id: "exploring",
  title: "What I'm exploring",
  text: "With my co-author, Leelavathi Rajamanickam, I presented a paper on phishing website detection at ISBCE 2026. I'm interested in AI that people can understand and check.",
  link: { label: "See research", href: "/research" },
};

export const starting: AboutRow = {
  id: "starting",
  title: "What I'm starting",
  text: "I founded NG First Tech in May 2024 to work on software, IT support and digital solutions. It is where I learn how technology and business fit together.",
  link: { label: "See ventures", href: "/ventures" },
};

/** Finds a role in data/experience.ts; `organization` overrides how it is shown here. */
function role(name: string, organizationInData: string, organization = organizationInData) {
  const found = allLeadership.find(
    (item) => item.role === name && item.organization === organizationInData,
  );
  if (!found) throw new Error(`Role not found in data/experience.ts: ${name}`);
  return { role: found.role, organization };
}

/** Photo beside the Leadership list: the EXCO certificate, from data/experience.ts. */
export const leadershipPhoto = allLeadership.find((item) => item.photo)?.photo;

export const leadership = {
  id: "leadership",
  title: "Leadership",
  items: [
    role("Vice President of Membership", "AIU Toastmasters"),
    role(
      "EXCO Member, Community Outreach and Collaboration",
      "School of Computing and Informatics Committee, AIU",
    ),
    role("Developer and Exco of ICT", "AIU Al-Qist Developer Team"),
    role("Committee Member", "Cybersecurity Week 2026, AIU", "Cybersecurity Week 2026"),
    role("Committee Member", "Kedah Maker Fair (KMF) 2026, AIU", "Kedah Maker Fair (KMF) 2026"),
  ],
  link: { label: "See experience", href: "/experience" },
};

export const education: AboutRow = {
  id: "education",
  title: "Education",
  text: `${degree.title}, ${degree.institution}. Expected graduation: ${degree.expected}.`,
};

/** Shown under Education. */
export const award = { title: deansList.title, detail: deansList.period };

export const goingTo: AboutRow = {
  id: "going",
  title: "Where I'm going",
  text: "I want to grow as an engineer on ambitious teams, continue into postgraduate study, and build technology companies that solve practical problems in Africa and beyond.",
};
