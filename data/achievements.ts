import { research, type InfoItem } from "@/data/research";
import { deejasCertificate } from "@/data/projects";
import { deansListAchievement } from "@/data/education";

export const awards: InfoItem[] = [deansListAchievement];

// Add one entry to a list below to add one item to the Achievements page.

export const researchPresentations: InfoItem[] = [research];

export const clientRecognition: InfoItem[] = [
  {
    label: "DeeJas Diversia",
    title: "Certificate of Appreciation",
    // No date: the certificate does not show one.
    detail:
      "For the design, development and deployment of the official business website. Signed by Khadija Yusha'u Jibril, Founder and CEO.",
    image: {
      src: deejasCertificate,
      alt: "Certificate of Appreciation from DeeJas Diversia to Usman Anyalo Usman",
    },
    link: { label: "View certificate", href: deejasCertificate },
  },
];

export const universityRecognition: InfoItem[] = [
  {
    label: "School of Computing and Informatics",
    title: "Certificates of Appreciation",
    date: "December 2026",
    detail: "For service as an EXCO member and on the Kedah Maker Fair committee.",
    photos: [
      {
        src: "/certificates/sci-certificates-2026.jpg",
        alt: "Usman holding two AIU certificates of appreciation",
      },
    ],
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
    photos: [
      {
        src: "/certificates/pcep-presentation.jpg",
        alt: "Usman receiving his PCEP certificate at AIU",
      },
    ],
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
    label: "Talentbank · Penang Marriott Hotel",
    title: "Penang Career Fair 2026",
    date: "1 August 2026",
    detail: "Attendee.",
    description:
      "Met employers and explored careers across different industries.",
    photos: [
      {
        src: "/certificates/penang-career-fair-2026.jpg",
        alt: "Usman at the Penang Career Fair 2026",
      },
    ],
  },
  {
    title: "UUM Career Fair 2026",
    date: "18 May 2026",
    detail: "Represented AIU.",
    photos: [
      {
        src: "/certificates/uum-career-fair-2026.jpg",
        alt: "Usman Anyalo Usman at UUM Career Fair 2026",
      },
    ],
    link: {
      label: "View photo",
      href: "/certificates/uum-career-fair-2026.jpg",
    },
  },
  {
    label: "Cybersecurity Week 2026, AIU",
    title: "CTF Competition",
    detail: "Participant.",
    link: { label: "View certificate", href: "/certificates/ctf-2026.jpg" },
  },
  {
    label: "Kuala Lumpur",
    title: "ChainVibe KL 2026",
    detail: "Attendee.",
    description:
      "A two-day AI and Web3 event for builders, held during the Malaysia Blockchain Week season. Sessions covered AI, blockchain, digital infrastructure and startups.",
    photos: [
      {
        src: "/certificates/chainvibe-stage.jpg",
        alt: "Usman on stage at ChainVibe KL 2026",
      },
      {
        src: "/certificates/chainvibe-kl-2026.jpg",
        alt: "ChainVibe KL event screen",
      },
    ],
  },
  {
    label: "Universiti Utara Malaysia",
    title: "I-Future UUM 2025: International Young Future Leaders Summit",
    date: "19 June 2025",
    detail: "Participant, selected by AIU.",
    link: {
      label: "View certificate",
      href: "/certificates/ifuture-uum-2025.jpg",
    },
  },
];

export const achievementGroups = [
  { id: "awards", title: "Awards", items: awards },
  { id: "research", title: "Research", items: researchPresentations },
  { id: "client-recognition", title: "Client recognition", items: clientRecognition },
  { id: "university-recognition", title: "University recognition", items: universityRecognition },
  { id: "certifications", title: "Certifications", items: certifications },
  { id: "activities", title: "Activities and events", items: activities },
];
