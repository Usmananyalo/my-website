import { leadership as allLeadership } from "@/data/experience";
import { projects } from "@/data/projects";

// Text for the About page. Shared facts (project names, leadership roles)
// come from data/projects.ts and data/experience.ts.

export const intro = {
  heading:
    "I build software end to end, from the database to the screen people use.",
  text: "I'm Usman Anyalo Usman, a software developer from Nigeria studying Computer Science in Malaysia. I work mainly on full-stack and backend development, and I add AI where it makes a product more useful.",
};

function project(name: string) {
  const found = projects.find((item) => item.name === name);
  if (!found) throw new Error(`Project not found in data/projects.ts: ${name}`);
  return found;
}

export const selectedWork = {
  title: "Selected work",
  items: [
    {
      project: project("UbuntuEducation"),
      text: "I handled most of the development of this AI English-learning platform: the React interface, Node.js API, PostgreSQL database, AI chat and speech, an Android version and more than 600 automated tests.",
    },
    {
      project: project("DeeJas Diversia"),
      text: "I built a website where customers send orders and the business manages them from a private dashboard.",
    },
  ],
  link: { label: "See all projects", href: "/projects" },
};

export const focus = {
  title: "What I focus on",
  items: [
    {
      title: "Software Engineering",
      text: "I work with TypeScript, React, Next.js, Node.js and PostgreSQL. My client work has included access control, automated testing and deployment.",
    },
    {
      title: "Artificial Intelligence",
      text: "I build AI into working products: chat, speech, and answers based on stored content. On UbuntuEducation, I also added controls for AI usage and cost.",
    },
    {
      title: "Research and Technical Exploration",
      text: "With my co-author, Leelavathi Rajamanickam, I presented a paper at ISBCE 2026 comparing models that detect phishing websites.",
    },
    {
      title: "Product Development and Entrepreneurship",
      text: "I founded NG First Tech in May 2024, a technology initiative for software, IT support and digital solutions. I also built Career Compass, an AI career guide prototype, and entered it in the Career OS Hackathon 2026. In the long term, I want to build my own technology company.",
    },
  ],
};

function role(name: string, organization: string) {
  const found = allLeadership.find(
    (item) => item.role === name && item.organization === organization,
  );
  if (!found) throw new Error(`Role not found in data/experience.ts: ${name}`);
  return found;
}

export const leadership = {
  title: "Leadership",
  items: [
    role("Vice President of Membership", "AIU Toastmasters"),
    role("Committee Member", "Cybersecurity Week 2026, AIU"),
    role("Developer and Exco of ICT", "AIU Al-Qist Developer Team"),
  ],
  link: { label: "See full experience", href: "/experience" },
};

export const education = {
  title: "Education",
  text: "Bachelor of Computer Science, Albukhary International University, Malaysia. Expected graduation: December 2027.",
};

export const closing = {
  text: "I'm looking for remote work in software development, backend engineering and AI application development.",
  link: { label: "Get in touch", href: "/contact" },
};
