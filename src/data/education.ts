export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  date?: string;
};

export type Achievement = {
  title: string;
  detail?: string;
};

export const education: EducationItem[] = [
  {
    degree: "Product Management Program",
    institution: "Indian School of Business (ISB)",
    period: "2025",
  },
  {
    degree: "Associate Product Manager Program (CAPM)",
    institution: "Institute of Product Leadership",
    period: "2025",
  },
  {
    degree: "M.Sc. — Mathematics",
    institution: "Sri Krishnadevaraya University",
    period: "2014",
  },
  {
    degree: "B.Sc. — Computer Science",
    institution: "Osmania University",
    period: "2004",
  },
];

export const certifications: Certification[] = [
  {
    title: "Product Management Program",
    issuer: "Indian School of Business (ISB)",
    date: "2025",
  },
  {
    title: "Associate Product Management Program (CAPM)",
    issuer: "Institute of Product Leadership",
    date: "2025",
  },
  {
    title: "TRIPLE Program — Thomson Reuters India–Philippines Leadership & Empowerment",
    issuer: "Thomson Reuters (selected via 3-level DDI interview)",
    date: "2022",
  },
];

export const achievements: Achievement[] = [
  {
    title: "25% QA Testing Efficiency Improvement",
    detail:
      "Optimized test planning, execution workflows, and QA resource allocation across concurrent release cycles.",
  },
  {
    title: "30% Faster Defect Resolution",
    detail:
      "Strengthened defect tracking, prioritization, and cross-functional issue-resolution processes.",
  },
  {
    title: "35% Release-Readiness Predictability",
    detail:
      "Structured entry / exit criteria, proactive blocker resolution, and tighter QA / Agile coordination.",
  },
  {
    title: "250+ Test Cases Automated",
    detail:
      "Added / automated across critical ONESOURCE Income Tax functionalities — reducing manual dependency.",
  },
  {
    title: "3-Year Intern Program Lead",
    detail:
      "Led a cross-team intern development program covering onboarding, task allocation, progress tracking, and readiness assessment.",
  },
];
