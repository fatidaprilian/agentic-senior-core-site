export type SkillCategory =
  | "Workflow"
  | "Domain"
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
    category: "Workflow",
    optIn: false,
    summary:
      "Plans greenfield scaffolding, brownfield features, and refactors in reviewable slices with direct commit messages.",
    examplePrompt: "/asc-develop break down tasks for invoice approval workflow",
  },
  {
    num: "02",
    command: "/asc-test",
    title: "Testing & Debugging",
    domain: "Root Cause & Verification",
    category: "Workflow",
    optIn: false,
    summary:
      "Runs root-cause debugging, vertical-slice TDD, Playwright E2E, and container tests while blocking weakened assertions.",
    examplePrompt: "/asc-test investigate flaky auth end-to-end failure",
  },
  {
    num: "03",
    command: "/asc-review",
    title: "Code Review & Static Security",
    domain: "PR Triage & Deduplication",
    category: "Workflow",
    optIn: false,
    summary:
      "Audits diffs for security gaps, swallowed errors, broken callers, and duplicate code with concrete failure proof.",
    examplePrompt: "/asc-review audit recent diff for security gaps and clones",
  },
  {
    num: "04",
    command: "/asc-backend",
    title: "System Design & Backend",
    domain: "APIs, SQL & Resilience",
    category: "Domain",
    optIn: false,
    summary:
      "Designs REST and GraphQL APIs, SQL schemas, connection pools, transactional outboxes, and outbound timeouts.",
    examplePrompt: "/asc-backend design idempotent billing webhook handler",
  },
  {
    num: "05",
    command: "/asc-ui",
    title: "Frontend Engineering",
    domain: "Layout, Tokens & Accessibility",
    category: "Domain",
    optIn: false,
    summary:
      "Replaces card grids with semantic tables and lists, reuses design tokens, and enforces WCAG 2.2 AA and single-language copy.",
    examplePrompt: "/asc-ui audit dashboard layout for contrast and card soup",
  },
  {
    num: "06",
    command: "/asc-deploy",
    title: "Deployment & Infrastructure",
    domain: "Containers & Hosting",
    category: "Domain",
    optIn: false,
    summary:
      "Hardens multi-stage Dockerfiles, CI pipelines, health checks, and zero-downtime rollouts for cloud, Kubernetes, or VPS.",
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
      "Runs read-only exploratory QA in a live browser, triages reproducible bugs, and scores release readiness.",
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
      "Verifies auth boundaries (BOLA/IDOR, OAuth 2.1, agentic risks) within authorized scope and hands findings to /asc-test.",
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
      "Checks crawlability, canonicals, sitemaps, SSR parity, JSON-LD, hreflang, and Core Web Vitals via asc preview --seo.",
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
      "Routes tasks to the right skill, maps repository layers, and stores undoable local preferences outside your repo.",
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
