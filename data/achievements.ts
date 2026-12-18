import type { InfoItem } from "@/data/research";

// Add one entry to a list below to add one item to the Achievements page.

export const researchPresentations: InfoItem[] = [
  {
    label: "ISBCE 2026",
    title:
      "Feature Selection and Explainable Machine Learning for Phishing Website Detection: A Comparative Study of Classification Models",
    date: "13–15 October 2026",
    detail: "Presented with co-author Leelavathi Rajamanickam.",
  },
];

export const certifications: InfoItem[] = [
  {
    label: "Python Institute",
    title: "PCEP – Certified Entry-Level Python Programmer",
    date: "5 October 2026",
    detail: "Exam score 97%.",
    image: {
      src: "/certificates/pcep.jpg",
      alt: "PCEP – Certified Entry-Level Python Programmer certificate from Python Institute, issued to Usman Anyalo Usman",
    },
    link: {
      label: "Verify credential",
      href: "https://verify.openedg.org/?id=C0du.Cw1u.EHVA",
    },
  },
  {
    label: "MIMOS / Malaysia Blockchain Infrastructure",
    title: "Preview of Blockchain & Digital Trust: Beyond Cryptocurrency",
    date: "6 September 2026",
    detail: "Certificate of Completion.",
    image: {
      src: "/certificates/blockchain-mimos.jpg",
      alt: "Certificate of Completion for Preview of Blockchain & Digital Trust: Beyond Cryptocurrency, issued to Usman Anyalo Usman",
    },
    link: {
      label: "Verify credential",
      href: "https://certasign.malaysiablockchain.my/verify?id=CERT-20260910-449ED6",
    },
  },
  {
    label: "Google / Coursera",
    title: "Google IT Support Professional Certificate",
    date: "19 August 2026",
    detail: "Professional Certificate, 6 courses.",
    image: {
      src: "/certificates/google-it-support.jpg",
      alt: "Google IT Support Professional Certificate from Coursera, issued to Usman Anyalo Usman",
    },
    link: {
      label: "Verify credential",
      href: "https://coursera.org/verify/professional-cert/P9HUCK4AYZHY",
    },
  },
];

export const activities: InfoItem[] = [
  {
    label: "Talentbank",
    title: "Penang Career Fair",
    date: "August 2026",
    detail: "Attended.",
  },
  {
    title: "UUM Career Fair",
    date: "May 2026",
    detail: "Represented AIU.",
  },
  {
    label: "Cybersecurity Week 2026, AIU",
    title: "CTF Competition",
    detail: "Participant. Certificate of Appreciation.",
  },
  {
    label: "AI and Web3 event",
    title: "ChainVibe KL 2026",
    detail: "Attended.",
  },
  {
    title: "I-Future UUM International Young Future Leaders Summit",
    date: "June 2025",
    detail: "Selected by AIU to participate.",
  },
];

export const achievementGroups = [
  { id: "research", title: "Research", items: researchPresentations },
  { id: "certifications", title: "Certifications", items: certifications },
  { id: "activities", title: "Activities and events", items: activities },
];
