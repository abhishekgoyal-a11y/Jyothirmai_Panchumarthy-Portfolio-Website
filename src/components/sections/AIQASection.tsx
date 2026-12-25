"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  ListChecks,
  Network,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

const phases = [
  {
    icon: Sparkles,
    phase: "AI-Driven UI Automation",
    activity: "TestTrigger",
    description:
      "Introduced AI-driven UI automation via TestTrigger — expanded automated testing capabilities and reduced reliance on manual testing across ONESOURCE Income Tax surfaces.",
  },
  {
    icon: Code2,
    phase: "Copilot-Assisted Framework",
    activity: "Playwright + Visual Studio",
    description:
      "Extended Playwright framework using GitHub Copilot in Visual Studio to develop AI-assisted automated coverage for the K1 Transfers checklist.",
  },
  {
    icon: BrainCircuit,
    phase: "Agentic AI POCs",
    activity: "Stories → tests",
    description:
      "Built Agentic AI proofs-of-concept that generate manual test cases, automation scripts, and API tests directly from Azure DevOps user stories.",
  },
  {
    icon: Network,
    phase: "MCP App Testing",
    activity: "Tax regulatory validation",
    description:
      "Tested MCP-based applications integrated with tax regulatory systems — validating tool responses, data accuracy, and compliance with tax rules.",
  },
  {
    icon: ListChecks,
    phase: "GenAI in QA",
    activity: "Across the lifecycle",
    description:
      "Applied GenAI — ChatGPT-class reasoning and GitHub Copilot — across test design, authoring, and triage inside enterprise release pipelines.",
  },
  {
    icon: Zap,
    phase: "Outcome",
    activity: "250+ automated, 35% faster",
    description:
      "AI-driven QA plus framework modernization delivered 250+ automated test cases, 25% efficiency gain, 30% faster defect resolution, and 35% release-readiness predictability.",
  },
];

export function AIQASection() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="ai-qa" className="section-padding" aria-label="AI-Driven QA">
      <div className="container-wide">
        <SectionHeading
          eyebrow="AI & QA"
          title="AI-Driven Quality Engineering"
          description="TestTrigger, GitHub Copilot, Agentic AI POCs, and MCP application testing — in enterprise production, not demos."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {phases.map((phase, i) => {
            const Icon = phase.icon;
            return (
              <motion.div
                key={phase.phase}
                initial={reduced ? undefined : { opacity: 0, y: 14 }}
                whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={reduced ? undefined : { y: -3 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md hover:border-primary/30"
              >
                <span
                  aria-hidden
                  className="absolute right-3 top-1 select-none text-7xl font-black leading-none text-foreground/[0.04]"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  aria-hidden
                  className="absolute left-0 top-4 bottom-4 w-0.5 rounded-full bg-gradient-to-b from-primary/80 to-primary/20"
                />

                <div className="relative pl-3">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-primary/70">
                        {phase.phase}
                      </div>
                      <div className="text-sm font-semibold text-foreground">
                        {phase.activity}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {phase.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 8 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-4 rounded-xl border border-primary/20 bg-primary/5 px-6 py-4"
        >
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            <Workflow className="h-3.5 w-3.5" />
            Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {["TestTrigger", "GitHub Copilot", "Agentic AI", "MCP", "GenAI", "n8n", "Azure DevOps"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-md border border-primary/20 bg-card px-2.5 py-1 text-xs font-medium text-foreground/85"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
