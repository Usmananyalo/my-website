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
    pictures: [{ src: deejasCertificate, alt: "Certificate of Appreciation from DeeJas Diversia to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: deejasCertificate },
  },
];

export const universityRecognition: InfoItem[] = [
  {
    label: "School of Computing and Informatics",
    title: "Certificates of Appreciation",
    date: "December 2026",
    detail: "For service as an EXCO member and on the Kedah Maker Fair committee.",
    pictures: [
      {
        src: "/certificates/sci-certificates-2026.jpg",
        alt: "Usman holding two AIU certificates of appreciation",
        kind: "photo",
        focus: "50% 15%",
      },
    ],
    link: {
      label: "View certificate",
      href: "/certificates/sci-certificates-2026.jpg",
    },
  },
];

export const certifications: InfoItem[] = [
  {
    label: "Python Institute",
    title: "PCEP – Certified Entry-Level Python Programmer",
    date: "5 October 2026",
    detail: "Exam score 97%.",
    pictures: [
      {
        src: "/certificates/pcep.jpg",
        alt: "PCEP certificate for Usman Anyalo Usman",
        kind: "certificate",
      },
      {
        src: "/certificates/pcep-presentation.jpg",
        alt: "Usman receiving his PCEP certificate at AIU",
        kind: "photo",
        focus: "60% 50%",
      },
    ],
    link: {
      label: "View certificate",
      href: "/certificates/pcep.jpg",
    },
    secondaryLink: {
      label: "Verify credential",
      href: "https://verify.openedg.org/?id=C0du.Cw1u.EHVA",
    },
  },
  {
    label: "MIMOS / Malaysia Blockchain Infrastructure",
    title: "Preview of Blockchain & Digital Trust: Beyond Cryptocurrency",
    date: "6 September 2026",
    detail: "Certificate of Completion.",
    pictures: [{ src: "/certificates/blockchain-mimos.jpg", alt: "Certificate of Completion for Preview of Blockchain & Digital Trust: Beyond Cryptocurrency, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: {
      label: "View certificate",
      href: "/certificates/blockchain-mimos.jpg",
    },
    secondaryLink: {
      label: "Verify credential",
      href: "https://certasign.malaysiablockchain.my/verify?id=CERT-20260910-449ED6",
    },
  },
  {
    label: "Google / Coursera",
    title: "Google IT Support Professional Certificate",
    date: "19 August 2026",
    detail: "Professional Certificate, 6 courses.",
    pictures: [{ src: "/certificates/google-it-support.jpg", alt: "Google IT Support Professional Certificate from Coursera, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: {
      label: "View certificate",
      href: "/certificates/google-it-support.jpg",
    },
    secondaryLink: {
      label: "Verify credential",
      href: "https://coursera.org/verify/professional-cert/P9HUCK4AYZHY",
    },
  },
];

export const workshopsAndTraining: InfoItem[] = [
  {
    label: "IBM / Coursera",
    title: "Introduction to HTML, CSS, & JavaScript",
    date: "25 December 2026",
    detail: "Online course.",
    pictures: [{ src: "/certificates/ibm-html-css-javascript.jpg", alt: "IBM course certificate for Introduction to HTML, CSS, & JavaScript from Coursera, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/ibm-html-css-javascript.jpg" },
    secondaryLink: { label: "Verify credential", href: "https://coursera.org/verify/BERSP9HB8EF6" },
  },
  {
    label: "IBM / Coursera",
    title: "Introduction to Software Engineering",
    date: "3 November 2026",
    detail: "Online course.",
    pictures: [{ src: "/certificates/ibm-software-engineering.jpg", alt: "IBM course certificate for Introduction to Software Engineering from Coursera, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/ibm-software-engineering.jpg" },
    secondaryLink: { label: "Verify credential", href: "https://coursera.org/verify/31Z7YSVCU83Y" },
  },
  {
    label: "UDZ International Institute",
    title: "Design Mastery: From Skillset to Income",
    date: "October 2025",
    detail: "Passed the final assessment.",
    pictures: [{ src: "/certificates/design-mastery-2025.jpg", alt: "Design Mastery: From Skillset to Income certificate issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/design-mastery-2025.jpg" },
  },
  {
    label: "AIU",
    title: "Mastering Emotional Intelligence in Leadership",
    date: "16 June 2025",
    pictures: [{ src: "/certificates/emotional-intelligence-2025.jpg", alt: "AIU certificate for Mastering Emotional Intelligence in Leadership, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/emotional-intelligence-2025.jpg" },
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
    pictures: [
      {
        src: "/certificates/penang-career-fair-2026.jpg",
        alt: "Usman at the Talentbank Penang Career Fair",
        kind: "photo",
      },
    ],
    link: { label: "View photo", href: "/certificates/penang-career-fair-2026.jpg" },
  },
  {
    label: "Universiti Utara Malaysia",
    title: "UUM Career Fair 2026",
    date: "18 May 2026",
    detail: "Represented AIU.",
    pictures: [
      {
        src: "/certificates/uum-career-fair-2026.jpg",
        alt: "Usman Anyalo Usman at UUM Career Fair 2026",
        kind: "photo",
        focus: "50% 25%",
      },
    ],
    link: {
      label: "View photo",
      href: "/certificates/uum-career-fair-2026.jpg",
    },
  },
  {
    label: "Al-Qisc, AIU",
    title: "Exploring Sunnah Bootcamp 2025",
    date: "17–20 October 2025",
    detail: "Participant.",
    pictures: [{ src: "/certificates/sunnah-bootcamp-2025.jpg", alt: "Certificate of participation for Exploring Sunnah Bootcamp 2025, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/sunnah-bootcamp-2025.jpg" },
  },
  {
    label: "Universiti Utara Malaysia",
    title: "I-Future UUM 2025: International Young Future Leaders Summit",
    date: "19 June 2025",
    detail: "Participant, selected by AIU.",
    pictures: [{ src: "/certificates/ifuture-uum-2025.jpg", alt: "I-Future UUM 2025 participant certificate issued to Usman Anyalo Usman", kind: "certificate" }],
    link: {
      label: "View certificate",
      href: "/certificates/ifuture-uum-2025.jpg",
    },
  },
  {
    label: "Cybersecurity Week 2026, AIU",
    title: "CTF Competition",
    detail: "Participant.",
    pictures: [{ src: "/certificates/ctf-2026.jpg", alt: "Cybersecurity Week 2026 CTF Competition certificate for Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/ctf-2026.jpg" },
  },
  {
    label: "Kuala Lumpur",
    title: "ChainVibe KL 2026",
    detail: "Attendee.",
    description:
      "A two-day AI and Web3 event for builders, held during the Malaysia Blockchain Week season. Sessions covered AI, blockchain, digital infrastructure and startups.",
    pictures: [
      {
        src: "/certificates/chainvibe-stage.jpg",
        alt: "Usman on stage at ChainVibe KL 2026, shaking hands and receiving a gift bag",
        kind: "photo",
      },
      {
        src: "/certificates/chainvibe-kl-2026.jpg",
        alt: "ChainVibe KL 2026 event screen in Kuala Lumpur",
        kind: "photo",
      },
    ],
    link: { label: "View photo", href: "/certificates/chainvibe-stage.jpg" },
  },
  {
    label: "Finance Students' Society, AIU",
    title: "From Bay al-Sarf to Forex Trading: Understanding Currency Exchange Through a Shariah Lens",
    detail: "Participant.",
    pictures: [{ src: "/certificates/finance-sharing-session.jpg", alt: "Finance Students' Society certificate for the currency exchange sharing session, issued to Usman Anyalo Usman", kind: "certificate" }],
    link: { label: "View certificate", href: "/certificates/finance-sharing-session.jpg" },
  },
];

export const achievementGroups = [
  { id: "awards", title: "Awards", items: awards },
  { id: "research", title: "Research", items: researchPresentations },
  { id: "client-recognition", title: "Client recognition", items: clientRecognition },
  { id: "university-recognition", title: "University recognition", items: universityRecognition },
  { id: "certifications", title: "Certifications", items: certifications },
  { id: "workshops-and-training", title: "Workshops and training", items: workshopsAndTraining },
  { id: "activities", title: "Activities and events", items: activities },
];
