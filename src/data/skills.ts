import { GITHUB_REPO_SLUG, GITHUB_REPO_URL } from "../constants/release.ts";
import { ADDITIONAL_HOST_COUNT } from "./hosts.ts";

export type SkillItem = {
  command: string;
  title: string;
  domain: string;
  optIn: boolean;
  summary: string;
  mechanism: string;
  references: readonly string[];
  examplePrompt: string;
};

export type CliTabId = "status" | "doctor" | "insights" | "profile" | "ascx";

export type CliSample = {
  id: CliTabId;
  label: string;
  badge: string;
  command: string;
  description: string;
  lines: readonly string[];
};

export type DocManual = {
  index: string;
  title: string;
  description: string;
  href: string;
};

export type ReferenceEntry = {
  name: string;
  body: string;
};

export const SKILLS_CATALOG: readonly SkillItem[] = [
  {
    command: "/asc",
    title: "Architecture & Meta",
    domain: "Repo Fingerprinting & Learning",
    optIn: false,
    summary:
      "Maps repository stack, directory layers, and import boundaries, tracks technical debt ledgers, and pressure-tests custom skills.",
    mechanism:
      "Reads codebase-profile.json cached out-of-repo and calibrates host-specific preferences without polluting team roots.",
    references: [
      "references/writing-skills.md",
      "asc profile --scan",
      "asc learn candidates",
    ],
    examplePrompt: "/asc map this codebase and document our layer patterns",
  },
  {
    command: "/asc-develop",
    title: "Lifecycle & Planning",
    domain: "Features, Subagents & Refactoring",
    optIn: false,
    summary:
      "Guides greenfield scaffolding, brownfield feature design, 1-hop execution plans, subagent orchestration, and clean Git/PR prose.",
    mechanism:
      "Enforces local business-flow traceability (load -> decide -> persist within <= 2 hops) and blocks AI commit boilerplate.",
    references: [
      "references/execution-plans.md",
      "references/subagent-orchestration.md",
      "references/git-and-pr-writing.md",
    ],
    examplePrompt: "/asc-develop break down tasks for invoice approval endpoint",
  },
  {
    command: "/asc-review",
    title: "Quality & Security Review",
    domain: "PR Triage, CWE & Clone Dedup",
    optIn: false,
    summary:
      "Conducts concrete-case PR reviews, large-diff triage (> 400 LOC), OWASP/ASI audits, cross-caller blast-radius checks, and jscpd dedup.",
    mechanism:
      "Requires concrete failing inputs or broken callers per finding and verifies scattered flow, CWE-404, CWE-390, and CWE-915 invariants.",
    references: [
      "references/clean-code-and-complexity.md",
      "references/concurrency-and-resources.md",
      "references/contracts-and-error-hygiene.md",
      "references/review-protocol.md",
    ],
    examplePrompt: "/asc-review audit recent diff for OWASP gaps and clones",
  },
  {
    command: "/asc-test",
    title: "Testing & Debugging",
    domain: "Root-Cause, TDD, E2E & AI Evals",
    optIn: false,
    summary:
      "Runs 4-phase systematic root-cause debugging, reproduction-first bugfix TDD, Playwright E2E, Testcontainers integration, and pass^k AI evals.",
    mechanism:
      "Pairs with PostInvocation test-integrity guards so agents cannot weaken assertions or mock the unit under test to pass.",
    references: [
      "references/systematic-debugging.md",
      "references/e2e-playwright.md",
      "references/test-design.md",
      "references/ai-evals.md",
    ],
    examplePrompt: "/asc-test investigate flaky auth E2E failure with root cause",
  },
  {
    command: "/asc-backend",
    title: "System Design & Backend",
    domain: "ADRs, APIs, SQL & Resilience",
    optIn: false,
    summary:
      "Covers 6-step lightweight ADRs, modular monolith defaults, REST/GraphQL RFC 9457 contracts, PostgreSQL 17/18 pooling, Outbox, and bounded fan-out.",
    mechanism:
      "Always-on core rules route non-trivial scale, consistency, queue, and multi-service prompts directly into this skill.",
    references: [
      "references/system-design.md",
      "references/api.md",
      "references/database.md",
      "references/resilience.md",
    ],
    examplePrompt: "/asc-backend design idempotent billing webhook with Outbox",
  },
  {
    command: "/asc-deploy",
    title: "Deployment & Infra",
    domain: "Docker, CI/CD, K8s & Hosting",
    optIn: false,
    summary:
      "Standardizes multi-stage Docker builds, CI/CD pipelines, Kubernetes health probes, and Vercel/Edge, Coolify/VPS, or cPanel targets.",
    mechanism:
      "Validates non-root containers, graceful shutdown hooks, zero-downtime rollouts, and secret injection hygiene.",
    references: [
      "references/infrastructure.md",
      "references/deployment-targets.md",
    ],
    examplePrompt: "/asc-deploy harden multi-stage Dockerfile and healthchecks",
  },
  {
    command: "/asc-ui",
    title: "Frontend Engineering",
    domain: "Anti-Card-Soup, Tokens & A11y",
    optIn: false,
    summary:
      "Enforces single-language copy decks, data-to-structure mapping (<ol>, <table>, divide-y, <dl>), 4-state async contracts, GPU motion, and WCAG 2.2 AA.",
    mechanism:
      "Works alongside page-copy-audit.cjs and asc preview CDP checks to guarantee zero horizontal overflow and zero card soup.",
    references: [
      "references/copy-deck.md",
      "references/data-to-structure.md",
      "references/states-and-a11y.md",
      "references/responsive-and-copy.md",
    ],
    examplePrompt: "/asc-ui audit dashboard layout for card soup and contrast",
  },
  {
    command: "/asc-pentest",
    title: "Security Verification",
    domain: "Authorized DAST & Agentic Probes",
    optIn: true,
    summary:
      "Explicit slash command only. Runs authorized Pentest Task Trees, BOLA/IDOR matrices, OAuth 2.1/Passkey, CSWSH, and ASI01–ASI10 checks.",
    mechanism:
      "Hard-gated behind explicit user slash invocation and target scope verification so offensive probes never trigger passively.",
    references: [
      "references/ai-agentic-security.md",
      "references/auth-session-client.md",
      "references/dast-baseline.md",
      "references/fuzzing-dsl.md",
    ],
    examplePrompt: "/asc-pentest run authorized BOLA and ASI01 probe on staging",
  },
];

export const TOTAL_SKILL_COUNT = SKILLS_CATALOG.length;
export const DEFAULT_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => !skill.optIn,
).length;
export const OPT_IN_SKILL_COUNT = SKILLS_CATALOG.filter(
  (skill) => skill.optIn,
).length;

export const CLI_SAMPLES: readonly CliSample[] = [
  {
    id: "status",
    label: "asc status",
    badge: "4-TIER MATRIX",
    command: "asc status",
    description:
      "Inspects detected hosts across Tier 1 (Full Hooks), Tier 2 (JS Plugin), Tier 3 (Skills Only), and Tier 4 (Instruction Only).",
    lines: [
      "$ asc status",
      "Agentic Senior Core -- Host Status",
      "",
      "  [x] Claude Code        [Tier 1 plugin]  detected",
      `      Install: claude plugin marketplace add ${GITHUB_REPO_SLUG}`,
      "  [x] Antigravity        [Tier 1 plugin]  detected",
      `      Install: agy plugin install ${GITHUB_REPO_URL}.git`,
      "  [x] Codex CLI          [Tier 1 plugin]  detected",
      `      Install: codex plugin marketplace add ${GITHUB_REPO_SLUG}`,
      "  [x] OpenCode           [Tier 2 plugin]  detected",
      "      Install: asc global --opencode (or asc adapter --opencode)",
      "  [x] Cursor             [Tier 1 adapter] detected",
      "      Install: asc adapter --cursor",
      "",
      "Capability tiers: Tier 1=Full Hooks | Tier 2=JS Plugin | Tier 3=Skills Only | Tier 4=Instruction Only.",
    ],
  },
  {
    id: "doctor",
    label: "asc doctor",
    badge: "HOOK DRY-RUN",
    command: "asc doctor",
    description:
      "Validates rule and hook manifests, resolves out-of-repo project storage, and executes live hook dry-runs.",
    lines: [
      "$ asc doctor",
      "Agentic Senior Core — Doctor",
      "",
      "  [PASS] manifest:rules/agentic-senior-core.md OK",
      "  [PASS] manifest:hooks.json      OK",
      "  [PASS] hook:agy-pre-tool-deny   OK",
      "  [PASS] hook:claude-pre-compact  OK",
      "  [PASS] hook:cursor-pre-shell    OK",
      "  [PASS] hook:codex-apply-patch   OK",
      "  [PASS] config:root              ~/.config/agentic-senior-core (profile=solo)",
      "",
      "Summary: 17 passed, 0 warnings, 0 failed",
    ],
  },
  {
    id: "insights",
    label: "asc insights",
    badge: "3-BUCKET LOOP",
    command: "asc insights --anonymize",
    description:
      "Separates overrideRate, fixRate, and ignoreRate per rule, tracks passive SHADOW rules, and surfaces Host-LLM Scout candidates.",
    lines: [
      "$ asc insights --anonymize",
      "Agentic Senior Core — Repo Evidence Insights (60d window)",
      "",
      "  [PASS] sec-sql-injection        hits=6   fixRate=100%  override=0%   [PROTECTED]",
      "  [PASS] cwe-390-empty-catch      hits=8   fixRate=88%   override=12%  [ACTIVE]",
      "  [WARN] style-comment-ratio      hits=12  fixRate=8%    ignore=83%    [NOISY / DEMOTED]",
      "  [SHADOW] prefer-early-return    shadowHits=5  shadowFixed=4  shadowUnaddressed=1",
      "",
      "Verification outcomes: ascx=19 pass / 1 fail | Stop gate blocks: 2 | Git reverts: 0",
      "Scout ready: 1 context-free candidate -> run 'asc learn candidates'",
    ],
  },
  {
    id: "profile",
    label: "asc profile",
    badge: "ZERO-FOOTPRINT",
    command: "asc profile --scan",
    description:
      "Fingerprints stack, layers, and import flow without spawning subprocesses, distinguishes solo vs team-guest repos, and stores state outside the repo.",
    lines: [
      "$ asc profile --scan",
      "Agentic Senior Core — Codebase Profile",
      "",
      "  Mode:        solo (author_commits=24, bot_filtered=3, .mailmap=active)",
      "  Store:       ~/.config/agentic-senior-core/projects/9c4f2a1b/",
      "  Stack:       tsx, ts, js | Manifests: package.json",
      "  Layers:      src/components, src/data, src/hooks, src/constants",
      "  Import flow: src -> src/components -> src/data (acyclic)",
      "  Naming:      PascalCase components | camelCase hooks",
      "",
      "Zero repository files created. Run 'asc profile --set team-guest' to override.",
    ],
  },
  {
    id: "ascx",
    label: "ascx",
    badge: "CACHE-SAFE",
    command: "ascx npm test",
    description:
      "Polyglot failure-tee wrapper across npm, tsc, pytest, go test, and cargo test. Supports ASC_CACHE_SAFE=1 for billed-cost A/B checks.",
    lines: [
      "$ ascx npm test",
      "PASS tests/adapter.test.mjs",
      "PASS tests/ascx-polyglot-adapters.test.mjs",
      "PASS tests/evidence-learning.test.mjs",
      "PASS tests/host-parity.test.mjs",
      "# tests 142 | pass 142 | fail 0",
      "",
      "[ascx: npm-test | exit 0 | 4820->434t (-91%)]",
    ],
  },
];

export const DOC_MANUALS: readonly DocManual[] = [
  {
    index: "01",
    title: "Installation & Hosts",
    description:
      `Setup for Claude Code, Antigravity, Codex CLI, Cursor, OpenCode, and ${ADDITIONAL_HOST_COUNT} other editors plus Windows/Linux specifics.`,
    href: `${GITHUB_REPO_URL}/blob/main/docs/INSTALLATION.md`,
  },
  {
    index: "02",
    title: "Architecture & Hooks",
    description:
      "Two-tier enforcement design, 5-host lifecycle hook contracts, 8 domain skills, and prompt-cache safety invariants.",
    href: `${GITHUB_REPO_URL}/blob/main/docs/architecture.md`,
  },
  {
    index: "03",
    title: "Configuration & Profiles",
    description:
      "Out-of-repo Repo Identity storage, team-guest vs solo detection, asc insights/learn controls, and ASC_CACHE_SAFE=1.",
    href: `${GITHUB_REPO_URL}/blob/main/docs/CONFIGURATION.md`,
  },
  {
    index: "04",
    title: "Agent Portability",
    description:
      "4-tier host capability matrix detailing hook event parity across plugin-tier and adapter-tier environments.",
    href: `${GITHUB_REPO_URL}/blob/main/docs/agent-portability.md`,
  },
  {
    index: "05",
    title: "Benchmarks & Pilot Logs",
    description:
      "Token, LOC, Wave 1–3 agy pilot tables, methodology caveats, and zero copy-audit violations in headless preview checks.",
    href: `${GITHUB_REPO_URL}/blob/main/benchmarks/RESULTS.md`,
  },
  {
    index: "06",
    title: "Empirical Grounding",
    description:
      "Primary citations behind every rule (OWASP 2025, USENIX Security, IEEE TSE, PointFive, IFScale, DDIA) with cautionary notes.",
    href: `${GITHUB_REPO_URL}/blob/main/docs/GROUNDING.md`,
  },
];

export const REFERENCE_GROUPS: Record<
  "Rules" | "Learning Loop" | "Hooks" | "Standards",
  readonly ReferenceEntry[]
> = {
  Rules: [
    {
      name: "Claim Evaluation Protocol",
      body: "Verify user technical claims against files, tests, and runtime constraints before agreeing; never flip a DISAGREE verdict on repetition alone.",
    },
    {
      name: "6-Step Decision Ladder",
      body: "Evaluate existing repo helpers, stdlib/native features, and installed dependencies before writing minimal code.",
    },
    {
      name: "Security & Boundary Contracts",
      body: "Parameterize SQL and shell calls, hash passwords with Argon2/bcrypt, isolate DTOs (CWE-915), dispose handles (CWE-404), and never swallow errors (CWE-390).",
    },
    {
      name: "Zero-Footprint Repo Hygiene",
      body: "Never create .asc/, .agents/, or CONVENTIONS.md in team roots unrequested; enforce single-language, direct human commit/PR prose.",
    },
  ],
  "Learning Loop": [
    {
      name: "3-Bucket Outcome Telemetry",
      body: "evidence.jsonl separates overrideRate, fixRate, and ignoreRate (60-day window, 2,000-line FIFO cap, weekly evidence-rollup.json summaries).",
    },
    {
      name: "Auto-Demotion & Security Immunity",
      body: "Non-security advisory or block gates auto-demote when overrideRate >= 15% (or 3 consecutive overrides); protected security rules never demote.",
    },
    {
      name: "Passive SHADOW Mode & Inline Ignores",
      body: "Test candidate rules silently via asc learn shadow <ruleId> and record rationale-backed // asc-ignore:<ruleId> -- <reason> overrides.",
    },
    {
      name: "Host-LLM Scout & Global Promotion",
      body: "Export anonymized clusters via asc insights --scout-payload; review candidates once evidenceCount >= 2 and promote context-free rules across >= 2 repos.",
    },
  ],
  Hooks: [
    {
      name: "Shared Core + Host Adapters",
      body: "Host-agnostic engines in hooks/core/ pair with thin adapters for Antigravity, Claude Code, Codex CLI, Cursor, and OpenCode V2.",
    },
    {
      name: "PreToolUse Guardrails",
      body: "Blocks curl|bash, irm|iex, pre-write secrets, HalluSquatted git clones, AI commit boilerplate, and redundant manifest packages across 6 ecosystems.",
    },
    {
      name: "Post-Edit & jscpd Clones",
      body: "Inspects new diff hunks for 46 slop/accessibility/CWE patterns plus full-file UI Card Soup, layout shell collisions, and jscpd clones.",
    },
    {
      name: "Stop Verification & Scope Drift",
      body: "Tracks completed background tasks, enforces fresh verification after edits, and guards unrequested sensitive files with bounded retry caps to prevent loops.",
    },
  ],
  Standards: [
    {
      name: "OWASP 2025 & Agentic Security",
      body: "Aligned with OWASP Top 10:2025, ASVS v5.0, Agentic Top 10 (ASI01–ASI10), OAuth 2.1, WebAuthn/Passkeys, and USENIX HalluSquatting studies.",
    },
    {
      name: "Frontend & Accessibility",
      body: "Grounded in WCAG 2.2 AA (SC 2.4.11 focus-not-obscured, SC 2.5.8 target size), WAI-ARIA 1.2 APG, Nielsen Norman Heuristics, and Core Web Vitals INP <= 200ms.",
    },
    {
      name: "Architecture & Reliability",
      body: "Incorporates Kleppmann fencing tokens & Transactional Outbox, Tail-at-Scale hedged reads, Prime Video modular monolith economics, and AWS REL05-BP01.",
    },
    {
      name: "Prompt Cache & Instruction Density",
      body: "Built around IFScale (arXiv:2507.11538), ETH Zurich AGENTS.md studies, and PointFive (arXiv:2607.12161) append-only cache locality.",
    },
  ],
};
