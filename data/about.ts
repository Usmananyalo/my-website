import { certifications } from "@/data/achievements";
import { deansList, degree } from "@/data/education";
import { findRole, leadership as allLeadership, work } from "@/data/experience";
import type { WorkEntry } from "@/data/home";
import { researchPhoto, researchPage } from "@/data/research";
import { ngFirstTech, venturesPage } from "@/data/ventures";

// Text for the About page (docs/about-design.html). Facts such as dates,
// links and roles come from the other data files.

const ubuntu = findRole(work, "Software Engineer (Contract)", "UbuntuEducation (remote)");

export const intro = {
  heading: ["Software Engineer", "& Technology Builder"],
  text: "I'm Usman Anyalo Usman, a Computer Science student and software developer based in Malaysia. My work focuses on full-stack engineering, backend development and AI-powered applications. I'm interested in building useful technology, exploring intelligent systems and developing products that address real-world problems.",
  button: { label: "See my work", href: "#work" },
};

/** Three short facts under the intro. */
export const highlights = [
  { title: "UbuntuEducation", text: "Contract software engineer, 2026" },
  { title: "ISBCE 2026", text: "Presented research on phishing detection" },
  { title: ngFirstTech.name, text: `Founder, since ${ngFirstTech.dates?.split(" – ")[0]}` },
];

export const workOn = {
  title: "What I work on",
  items: [
    {
      title: "Software engineering",
      text: "Full-stack applications with TypeScript, React, Next.js, Node.js and PostgreSQL, including access control, automated testing and deployment.",
    },
    {
      title: "Artificial intelligence",
      text: "AI features inside working products: chat, speech, and answers based on stored content, with controls for usage and cost.",
    },
    {
      title: "Research and technical exploration",
      text: "Explainable machine learning, cybersecurity and applied prediction models.",
    },
    {
      title: "Product development and entrepreneurship",
      text: "Turning ideas into prototypes, working directly with clients, and running a technology initiative.",
    },
  ],
};

export const aboutWork = {
  title: "Selected engineering work",
  featured: [
    {
      name: "UbuntuEducation",
      label: `Contract, ${ubuntu.dates}`,
      text: "An AI English-learning platform for web and Android. I handled most of the development, from the interface to the database, with more than 600 automated tests.",
    },
    {
      name: "DeeJas Diversia",
      label: "Freelance client project",
      text: "A business website where customers send orders, with a private dashboard to manage them. The client recognised the work with a signed certificate.",
    },
  ] satisfies WorkEntry[],
  more: [
    {
      name: "Career Compass",
      label: "Personal project, prototype",
      text: "An AI career guide that compares career paths and gives personal advice. I designed and built the prototype, and entered it in the Career OS Hackathon 2026.",
    },
  ] satisfies WorkEntry[],
};

/** "Explainable AI" becomes "explainable AI". */
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export const aboutResearch = {
  title: "Research and academic interests",
  photo: researchPhoto,
  paragraphs: [
    "With my co-author, Leelavathi Rajamanickam, I presented a paper at ISBCE 2026 that compares classification models for detecting phishing websites, using feature selection and explainable machine learning.",
    "I also built a model that predicts whether an NBA rookie’s career will last five years, reaching 72% test accuracy.",
  ],
  interests: `Interests: ${researchPage.interests.items.map(lowerFirst).join(", ")}`,
};

export const aboutVentures = {
  title: `Entrepreneurship and ${ngFirstTech.name}`,
  meta: `${ngFirstTech.role}, ${ngFirstTech.dates}`,
  lead: `${ngFirstTech.name} is my technology initiative for software development, IT support and digital solutions. I work on web and software projects and coordinate requirements and technical delivery.`,
  text: `In the long term, I want to build technology companies that use software and AI to solve practical problems, in Africa and beyond. ${venturesPage.exploring.note}`,
};

function certificate(title: string) {
  const found = certifications.find((item) => item.title === title);
  if (!found) throw new Error(`Certificate not found in data/achievements.ts: ${title}`);
  return found;
}

const pcep = certificate("PCEP – Certified Entry-Level Python Programmer");
const googleIt = certificate("Google IT Support Professional Certificate");

export const aboutEducation = {
  title: "Education and professional development",
  rows: [
    { title: degree.title, text: `${degree.institution}. Expected ${degree.expected}.` },
    { title: deansList.title.replace("'", "’"), text: deansList.period },
    { title: pcep.title, text: "Python Institute, October 2026. Score 97%.", verify: pcep.secondaryLink?.href },
    { title: googleIt.title, text: "Google and Coursera, August 2026", verify: googleIt.secondaryLink?.href },
  ],
  verifyLabel: "Verify",
};

const role = (name: string, organization: string) => findRole(allLeadership, name, organization);
const toastmasters = role("Vice President of Membership", "AIU Toastmasters");
const exco = role("EXCO Member, Community Outreach and Collaboration", "School of Computing and Informatics Committee, AIU");
const alQisc = role("Developer and Exco of ICT", "AIU Al-Qur'an and Islamic Club (Al-Qisc)");
const cyberWeek = role("Committee Member", "Cybersecurity Week 2026, AIU");
const makerFair = role("Committee Member", "Kedah Maker Fair (KMF) 2026, AIU");

/** Without the ", AIU" or "(KMF)" notes used on /experience. */
const plain = (organization: string) => organization.replace(/, AIU$/, "").replace(" (KMF)", "");

export const aboutLeadership = {
  title: "Leadership and community",
  rows: [
    { title: toastmasters.role, text: `${toastmasters.organization}, ${toastmasters.dates}` },
    { title: exco.role, text: `${plain(exco.organization)}, ${exco.dates}` },
    { title: alQisc.role, text: `${alQisc.organization}, ${alQisc.dates}` },
    {
      title: cyberWeek.role,
      text: `${plain(cyberWeek.organization)} and ${plain(makerFair.organization)}`,
    },
  ],
  photo: exco.photo,
  caption: "Receiving my EXCO certificate, December 2026",
};

export const aboutContact = {
  title: "Let’s talk",
};
