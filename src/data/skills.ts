export type SkillCategory =
  | "Workflow (HOW)"
  | "Domain (WHAT)"
  | "Opt-In Audit"
  | "Meta & Setup";

export type SkillItem = {
  num: string;
  command: string;
  title: string;
  domain: string;
  category: SkillCategory;
  optIn: boolean;
  summary: string;
  examplePrompt: string;
};

export const SKILLS_CATALOG: readonly SkillItem[] = [
  {
    num: "01",
    command: "/asc-develop",
    title: "Feature Planning & Delivery",
    domain: "Scaffolding, Plans & Refactoring",
    category: "Workflow (HOW)",
    optIn: false,
    summary:
      "Guides greenfield scaffolding, brownfield features, 3-tier slice-gated execution plans, subagent delegation, and clean commit prose without boilerplate.",
    examplePrompt: "/asc-develop break down tasks for invoice approval workflow",
  },
  {
    num: "02",
    command: "/asc-test",
    title: "Testing & Debugging",
    domain: "Root Cause & Verification",
    category: "Workflow (HOW)",
    optIn: false,
    summary:
      "Enforces 4-phase root-cause debugging, vertical-slice TDD, Playwright E2E, Testcontainers integration, and calibrated AI evals while blocking weakened assertions.",
    examplePrompt: "/asc-test investigate flaky auth end-to-end failure",
  },
  {
    num: "03",
    command: "/asc-review",
    title: "Code Review & Static Security",
    domain: "PR Triage & Deduplication",
    category: "Workflow (HOW)",
    optIn: false,
    summary:
      "Audits changes with bounded passes and cross-session audit watermarks for security boundaries, unhandled errors, caller impact, and duplicated code using concrete proof.",
    examplePrompt: "/asc-review audit recent diff for security gaps and clones",
  },
  {
    num: "04",
    command: "/asc-backend",
    title: "System Design & Backend",
    domain: "APIs, SQL & Resilience",
    category: "Domain (WHAT)",
    optIn: false,
    summary:
      "Guides 6-step architecture decisions, clean REST and GraphQL endpoints, safe database pooling, transactional outbox patterns, outbound timeouts, and graceful failure handling.",
    examplePrompt: "/asc-backend design idempotent billing webhook handler",
  },
  {
    num: "05",
    command: "/asc-ui",
    title: "Frontend Engineering",
    domain: "Layout, Tokens & Accessibility",
    category: "Domain (WHAT)",
    optIn: false,
    summary:
      "Maps data to semantic tables and lists instead of card grids, enforces design token reuse, responsive containment, WCAG 2.2 AA contrast, and single-language human microcopy contracts.",
    examplePrompt: "/asc-ui audit dashboard layout for contrast and card soup",
  },
  {
    num: "06",
    command: "/asc-deploy",
    title: "Deployment & Infrastructure",
    domain: "Containers & Hosting",
    category: "Domain (WHAT)",
    optIn: false,
    summary:
      "Hardens multi-stage Docker builds, CI pipelines, health probes, and zero-downtime rollouts across cloud, Kubernetes, or VPS targets.",
    examplePrompt: "/asc-deploy harden multi-stage Dockerfile and healthchecks",
  },
  {
    num: "07",
    command: "/asc-qa",
    title: "Exploratory QA & Release",
    domain: "Browser Audit & Go/No-Go",
    category: "Opt-In Audit",
    optIn: true,
    summary:
      "Explicit slash command only. Runs audit-only exploratory QA charters, live browser checks, Proof-of-Bug triage, ISO/IEC 25010 scoring, and Go/No-Go release gates.",
    examplePrompt:
      "/asc-qa run release readiness QA on checkout and mobile navigation",
  },
  {
    num: "08",
    command: "/asc-pentest",
    title: "Security Verification",
    domain: "Authorized Probes",
    category: "Opt-In Audit",
    optIn: true,
    summary:
      "Explicit slash command only. Runs source-to-sink recon, dual-view session ledgers, BOLA/IDOR, OAuth 2.1, and agentic probes with strict scope brakes and regression handoff to /asc-test.",
    examplePrompt: "/asc-pentest verify authorization boundaries on staging",
  },
  {
    num: "09",
    command: "/asc-seo",
    title: "Technical SEO Engineering",
    domain: "Crawl, Schema & Migrations",
    category: "Opt-In Audit",
    optIn: true,
    summary:
      "Explicit slash command only. Audits crawlability, canonicals, sitemaps, SSR parity, active 2026 JSON-LD, hreflang, CWV, and 4-phase migrations with asc preview --seo.",
    examplePrompt:
      "/asc-seo audit crawlability, canonical tags, and JSON-LD on this landing page",
  },
  {
    num: "10",
    command: "/asc",
    title: "Meta, Setup & Learning",
    domain: "Skill Routing & Fingerprinting",
    category: "Meta & Setup",
    optIn: false,
    summary:
      "Maps orthogonal skills, profiles repository stack and layer boundaries, and manages undo-first provisional preferences outside the project root.",
    examplePrompt: "/asc map this codebase and list which skills fit our stack",
  },
];

export const TOTAL_SKILL_COUNT = SKILLS_CATALOG.length;
export const DEFAULT_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => !skill.optIn,
).length;
export const OPT_IN_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => skill.optIn,
).length;
