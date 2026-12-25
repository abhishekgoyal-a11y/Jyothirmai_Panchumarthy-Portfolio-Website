export type SkillCategory = {
  id: string;
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "automation-ai",
    title: "Test Automation & AI",
    skills: [
      "Cypress",
      "Playwright",
      "TestTrigger",
      "AI-Driven UI Automation",
      "AI-Assisted Test Automation",
      "GitHub Copilot",
      "GenAI",
      "Agentic AI",
      "n8n",
    ],
  },
  {
    id: "api",
    title: "API Testing",
    skills: ["Postman", "FitNesse"],
  },
  {
    id: "accessibility-security",
    title: "Accessibility & Security",
    skills: [
      "WCAG Compliance",
      "US Accessibility Standards",
      "Canada Accessibility Standards",
      "OWASP ZAP",
    ],
  },
  {
    id: "tools",
    title: "Tools & IDEs",
    skills: ["Azure DevOps", "Azure Test Plans", "JIRA", "Visual Studio"],
  },
  {
    id: "quality-engineering",
    title: "Quality Engineering",
    skills: [
      "Quality Engineering Strategy",
      "Test Transformation",
      "Enterprise QA Leadership",
      "Test Governance",
      "Automation Framework Architecture",
      "Release Quality & Risk Management",
      "Defect & Continuous Improvement",
    ],
  },
  {
    id: "methodologies",
    title: "Methodologies",
    skills: [
      "Agile Delivery",
      "Scrum",
      "Scrum Master",
      "Cross-functional Leadership",
      "SDLC",
      "STLC",
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    skills: [
      "Strategic QA Leadership",
      "Team Building & People Development",
      "Problem Solving & Blocker Resolution",
      "Prioritization & Decision-Making",
    ],
  },
];
