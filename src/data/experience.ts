export type StackGroup = { label: string; items: string[] };

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  achievements: string[];
  stackGroups: StackGroup[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Associate QA Manager",
    company: "Thomson Reuters — ONESOURCE Income Tax",
    period: "2009 – Aug 2026",
    summary:
      "Led end-to-end QA for ONESOURCE Income Tax — the enterprise corporate tax-compliance platform supporting multinational organizations with federal, state, and international tax reporting — across Efile, State A&A, Organizer, K1 Transfers, and data import / export. Drove Cypress + Playwright automation modernization, AI-driven UI automation (TestTrigger), WCAG accessibility, and dual QA Manager + Scrum Master responsibilities.",
    achievements: [
      "Led end-to-end quality assurance for ONESOURCE Income Tax, an enterprise corporate tax-compliance platform supporting multinational organizations with federal, state, and international tax reporting — across Efile, State A&A, Organizer, K1 Transfers, and data import / export functionality.",
      "Directed release test strategy and execution across multiple concurrent releases — covering scope definition, entry / exit criteria, resource allocation, test environments, timelines, execution tracking, defect management, and release readiness.",
      "Drove QA automation modernization through adoption of Playwright for UI automation — including framework setup, automation best practices, and test-script development — while advancing expertise in modern automation architecture.",
      "Introduced AI-driven UI automation through TestTrigger, expanded automated testing capabilities, and reduced reliance on manual testing; further extended the Playwright framework using GitHub Copilot in Visual Studio to develop AI-assisted coverage for the K1 Transfers checklist.",
      "Automated API test execution using Postman Collection Runner.",
      "Gathered requirements from business users, wrote user stories with acceptance criteria, and reviewed business rules to confirm the product matched what the business needed for Integrated projects.",
      "Led cross-functional accessibility initiatives for WCAG-aligned updates — supporting compliance with applicable US and Canada accessibility standards while operating within stringent delivery timelines.",
      "Managed dual QA Manager and Scrum Master responsibilities — led QA team activities, facilitated Agile ceremonies, supported sprint execution, prioritized automation work, and proactively resolved blockers to maintain release readiness.",
      "Directed QA Automation execution through Azure Test Plans — managed test cases, test suites, execution tracking, and daily prioritization while applying manual, functional, integration, API, accessibility, and security testing methodologies including OWASP ZAP.",
      "Built QA organizational capability through structured onboarding and mentorship of interns for three consecutive years, led a cross-team intern development program covering task allocation, progress tracking, development support, and readiness assessment.",
      "Built Agentic AI POCs that generate manual test cases, automation scripts, and API tests directly from Azure DevOps user stories.",
      "Tested MCP-based applications integrated with tax regulatory systems — validating tool responses, data accuracy, and compliance with tax rules.",
      "Improved overall QA testing efficiency by 25% by optimizing test planning, execution workflows, and QA resource allocation across concurrent release cycles.",
      "Reduced average defect resolution turnaround time by 30% by strengthening defect tracking, prioritization, and cross-functional issue-resolution processes across QA, development, and product teams.",
      "Improved release-readiness predictability by 35% through structured entry / exit criteria, proactive blocker resolution, execution tracking, and tighter coordination across QA and Agile delivery teams.",
      "Added / automated 250+ test cases across critical ONESOURCE Income Tax functionalities — expanding automation capacity and reducing dependency on manual execution.",
    ],
    stackGroups: [
      { label: "Automation", items: ["Cypress", "Playwright", "TestTrigger"] },
      { label: "AI / Agentic", items: ["GitHub Copilot", "GenAI", "Agentic AI POCs", "n8n", "MCP"] },
      { label: "API", items: ["Postman", "FitNesse"] },
      { label: "Accessibility", items: ["WCAG", "US & Canada A11y Standards"] },
      { label: "Security", items: ["OWASP ZAP"] },
      { label: "Tools", items: ["Azure DevOps", "Azure Test Plans", "JIRA", "Visual Studio"] },
      { label: "Leadership", items: ["QA Manager", "Scrum Master", "Mentorship"] },
    ],
  },
  {
    role: "Test Engineer",
    company: "Mahindra Satyam — HMRI-104, IDSP, HMRI Website",
    period: "2007 – 2009",
    summary:
      "QA for public health systems — 104 Health Helpline, Integrated Disease Surveillance Project (IDSP), and HMRI public-facing website — covering functional, integration, and system testing for mission-critical health applications.",
    achievements: [
      "Tested the 104 Health Helpline emergency-response and health-advisory system — validating critical functionality and supporting reliable system operation.",
      "Validated data collection and reporting for the Integrated Disease Surveillance Project (IDSP), supporting the accuracy and reliability of public-health monitoring data.",
      "Tested the HMRI public-facing website for usability, functionality, UI behavior, and cross-browser compatibility — ensuring consistent user experience across supported environments.",
      "Executed functional, integration, and system testing using manual testing practices and HTML validation tools, applying structured testing methodologies across public-health applications.",
      "Collaborated with project teams to identify, document, and resolve defects — maintaining test documentation and supporting deployment readiness against defined requirements and quality expectations.",
    ],
    stackGroups: [
      { label: "Domain", items: ["Public Health", "Emergency Response", "Disease Surveillance"] },
      { label: "Testing", items: ["Functional", "Integration", "System", "Cross-Browser"] },
      { label: "Platforms", items: ["Web", "Public-Facing Applications"] },
    ],
  },
];
