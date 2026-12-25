export type Project = {
  id: string;
  name: string;
  description: string;
  approach: string[];
  impact?: string;
  tech: string[];
};

export const projects: Project[] = [
  {
    id: "onesource-income-tax",
    name: "ONESOURCE Income Tax — Enterprise Tax Compliance",
    description:
      "End-to-end QA leadership for Thomson Reuters' ONESOURCE Income Tax enterprise corporate tax-compliance platform — federal, state, and international reporting across Efile, State A&A, Organizer, K1 Transfers, and data import / export.",
    approach: [
      "Release test strategy across concurrent releases with entry / exit criteria",
      "Playwright + Cypress automation modernization with framework setup and best practices",
      "AI-driven UI automation through TestTrigger — reduced manual dependency",
      "GitHub Copilot in Visual Studio to extend Playwright coverage for K1 Transfers",
      "Azure Test Plans for execution tracking and daily prioritization",
      "Dual QA Manager + Scrum Master facilitation of sprint execution",
    ],
    impact:
      "25% QA efficiency gain · 30% faster defect resolution · 35% release-readiness predictability improvement · 250+ test cases automated.",
    tech: ["Playwright", "Cypress", "TestTrigger", "GitHub Copilot", "Azure DevOps", "Postman"],
  },
  {
    id: "agentic-ai-qa-pocs",
    name: "Agentic AI POCs — Azure DevOps to Tests",
    description:
      "Built Agentic AI proofs-of-concept that generate manual test cases, automation scripts, and API tests directly from Azure DevOps user stories — automating and streamlining software testing processes.",
    approach: [
      "Agentic AI pipelines consuming Azure DevOps user stories",
      "Automated generation of manual test cases",
      "Automation script generation",
      "API test generation",
      "Human review loop for quality and compliance",
    ],
    impact:
      "Shortened the user-story → test-asset loop and reduced manual QA authoring effort for tax-compliance work.",
    tech: ["Agentic AI", "Azure DevOps", "GenAI", "Playwright", "Postman"],
  },
  {
    id: "mcp-tax-regulatory-apps",
    name: "MCP-Based Application Testing — Tax Regulatory",
    description:
      "QA for MCP-based applications integrated with tax regulatory systems — validating tool responses, data accuracy, and compliance with tax rules.",
    approach: [
      "Tool-response validation for MCP-integrated applications",
      "Data accuracy checks against regulatory source data",
      "Compliance validation against US / Canada tax rules",
      "Integration testing across regulatory system boundaries",
    ],
    impact:
      "Validated correctness and compliance of MCP-based tax regulatory integrations before release.",
    tech: ["MCP", "API Testing", "Postman", "Compliance Validation"],
  },
  {
    id: "wcag-accessibility",
    name: "WCAG Accessibility — US & Canada Compliance",
    description:
      "Led cross-functional accessibility initiatives for WCAG-aligned updates — supporting compliance with US and Canada accessibility standards within stringent release timelines.",
    approach: [
      "WCAG-aligned requirement analysis and acceptance criteria",
      "Accessibility testing across target user flows",
      "US + Canada accessibility standards validation",
      "Cross-functional coordination across QA, dev, product, and legal",
    ],
    impact:
      "Shipped compliant accessibility updates across the ONESOURCE platform while meeting release deadlines.",
    tech: ["WCAG", "Accessibility Testing", "US A11y", "Canada A11y"],
  },
  {
    id: "owasp-zap-security",
    name: "OWASP ZAP Security Testing",
    description:
      "Applied OWASP ZAP security testing alongside functional, integration, API, and accessibility coverage — strengthening release security posture.",
    approach: [
      "OWASP ZAP scans across target surfaces",
      "Triage and prioritization of security findings",
      "Coordination with dev teams on fix validation",
      "Integration into QA lifecycle alongside functional and accessibility testing",
    ],
    impact:
      "Raised security awareness and coverage as part of standard release QA.",
    tech: ["OWASP ZAP", "Security Testing", "API Testing"],
  },
  {
    id: "public-health-hmri",
    name: "HMRI — Public Health Systems QA",
    description:
      "QA for public-health programs — 104 Health Helpline (emergency / advisory), Integrated Disease Surveillance Project (IDSP), and HMRI public website.",
    approach: [
      "Functional, integration, and system testing for mission-critical health apps",
      "Data collection and reporting validation for IDSP",
      "Public-facing website usability, UI, and cross-browser testing",
      "Defect lifecycle collaboration with project teams",
    ],
    impact:
      "Supported reliable operation of public-health emergency response and surveillance systems.",
    tech: ["Manual Testing", "Functional Testing", "Integration", "Cross-Browser"],
  },
];
