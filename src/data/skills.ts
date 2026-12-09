export type SkillItem = {
  num: string;
  command: string;
  title: string;
  domain: string;
  optIn: boolean;
  summary: string;
  examplePrompt: string;
};

export const SKILLS_CATALOG: readonly SkillItem[] = [
  {
    num: "01",
    command: "/asc-develop",
    title: "Lifecycle & Planning",
    domain: "Features & Refactoring",
    optIn: false,
    summary:
      "Guides new feature design, crisp execution plans, subagent delegation, and clean commit prose without AI boilerplate.",
    examplePrompt: "/asc-develop break down tasks for invoice approval endpoint",
  },
  {
    num: "02",
    command: "/asc-review",
    title: "Quality & Security Review",
    domain: "PR Triage & Deduplication",
    optIn: false,
    summary:
      "Audits changes for security boundaries, unhandled errors, caller impact, and duplicated code with concrete test cases.",
    examplePrompt: "/asc-review audit recent diff for security gaps and clones",
  },
  {
    num: "03",
    command: "/asc-test",
    title: "Testing & Debugging",
    domain: "Root Cause & Verification",
    optIn: false,
    summary:
      "Enforces reproduction-first debugging and real verification runs while blocking weakened assertions or mocked-out targets.",
    examplePrompt: "/asc-test investigate flaky auth end-to-end failure",
  },
  {
    num: "04",
    command: "/asc-ui",
    title: "Frontend Engineering",
    domain: "Layout, Tokens & A11y",
    optIn: false,
    summary:
      "Prevents monotonous card grids, enforces design token reuse, responsive overflow safety, and single-language copy.",
    examplePrompt: "/asc-ui audit dashboard layout for contrast and card soup",
  },
  {
    num: "05",
    command: "/asc-backend",
    title: "System Design & Backend",
    domain: "APIs, SQL & Resilience",
    optIn: false,
    summary:
      "Guides clean API contracts, safe database pooling, transactional outbox patterns, and graceful failure handling.",
    examplePrompt: "/asc-backend design idempotent billing webhook handler",
  },
  {
    num: "06",
    command: "/asc-deploy",
    title: "Deployment & Infra",
    domain: "Containers & Hosting",
    optIn: false,
    summary:
      "Hardens multi-stage Docker builds, CI pipelines, health probes, and zero-downtime rollouts across cloud or VPS targets.",
    examplePrompt: "/asc-deploy harden multi-stage Dockerfile and healthchecks",
  },
  {
    num: "07",
    command: "/asc",
    title: "Architecture & Meta",
    domain: "Codebase Fingerprinting",
    optIn: false,
    summary:
      "Learns repository stack, layer boundaries, and team preferences silently outside the project root.",
    examplePrompt: "/asc map this codebase and document our layer patterns",
  },
  {
    num: "08",
    command: "/asc-pentest",
    title: "Security Verification",
    domain: "Authorized Probes",
    optIn: true,
    summary:
      "Explicit slash command only. Runs authorized authorization, session, and agentic security verification against staging targets.",
    examplePrompt: "/asc-pentest verify authorization boundaries on staging",
  },
];

export const TOTAL_SKILL_COUNT = SKILLS_CATALOG.length;
export const DEFAULT_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => !skill.optIn,
).length;
export const OPT_IN_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => skill.optIn,
).length;
