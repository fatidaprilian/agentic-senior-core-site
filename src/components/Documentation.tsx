import { useState } from "react";
import { GITHUB_REPO_URL } from "../constants/release";

const docs = [
  [
    "Installation & Hosts",
    "Setup commands and enforcement matrix for 9 plugin-capable hosts and 14 instruction-tier editors.",
    `${GITHUB_REPO_URL}/blob/main/docs/INSTALLATION.md`,
  ],
  [
    "Architecture & Hooks",
    "Two-tier architecture, Antigravity/Claude/Codex hooks, 8 domain skills, and cache-safety invariants.",
    `${GITHUB_REPO_URL}/blob/main/docs/architecture.md`,
  ],
  [
    "Configuration & Profiles",
    "Zero-footprint out-of-repo profiles via asc profile, optional .asc/ overrides, and ASC_CACHE_SAFE=1.",
    `${GITHUB_REPO_URL}/blob/main/docs/CONFIGURATION.md`,
  ],
  [
    "Benchmarks & Grounding",
    "Primary citations behind every rule (OWASP, USENIX Security, IEEE TSE, PointFive) and empirical caveats.",
    `${GITHUB_REPO_URL}/blob/main/docs/GROUNDING.md`,
  ],
] as const;

const groups = {
  Rules: [
    [
      "Claim Evaluation Protocol",
      "Verify technical claims against files, tests, and constraints before agreeing; never flip a DISAGREE verdict on repetition alone.",
    ],
    [
      "6-step Decision Ladder",
      "Check existing codebase, stdlib/native features, and installed dependencies before writing minimal code.",
    ],
    [
      "Security & Contracts",
      "Parameterize queries and shell calls, isolate DTOs (CWE-915), dispose resources deterministically (CWE-404), and never swallow errors (CWE-390).",
    ],
    [
      "Zero-footprint hygiene",
      "Keep team repository roots free of .asc/ or .agents/ scaffolding unless explicitly requested; store project overrides out of repo.",
    ],
  ],
  Skills: [
    [
      "/asc & /asc-develop",
      "Codebase fingerprinting, adaptive preferences, debt scanning, execution plans, subagent orchestration, and clean refactoring.",
    ],
    [
      "/asc-review & /asc-test",
      "Concrete-case PR reviews, OWASP/ASI audits, clone dedup, 4-phase root-cause debugging, and TDD/E2E verification.",
    ],
    [
      "/asc-backend & /asc-deploy",
      "REST/GraphQL APIs, RFC 9457 error contracts, PostgreSQL/SQL migrations, service resilience, Docker, CI/CD, and cloud/VPS targets.",
    ],
    [
      "/asc-ui & /asc-pentest (opt-in)",
      "Pre-JSX language lock, anti-card-soup semantic layouts, 4-state contracts, WCAG 2.2 AA, and authorized DAST verification.",
    ],
  ],
  Hosts: [
    [
      "Google Antigravity",
      "Native plugin with SessionStart, PreToolUse, PreInvocation, PostInvocation, and Stop verification gates across App, IDE, and CLI.",
    ],
    [
      "Claude Code, Codex & Copilot CLI",
      "Plugin hooks enforce dependency gates, duplicate code checks, and session rule injection without per-project files.",
    ],
    [
      "OpenCode, Gemini, Devin, Hermes, OpenClaw",
      "Native plugin manifests, slash commands, and extension hooks across terminal and autonomous agent runtimes.",
    ],
    [
      "14 Instruction-Tier Editors",
      "Global user rules or single-file project adapters for Cursor, Windsurf, Cline, Copilot, Kiro, Continue, Zed, Aider, Kilo, Roo, and OpenHands.",
    ],
  ],
  Utilities: [
    [
      "asc global & asc adapter",
      "Install rules globally across detected hosts (add --with-git-hook for global pre-commit dedup) or emit per-repo adapters.",
    ],
    [
      "asc profile & asc status",
      "Inspect solo vs. team-guest context with out-of-repo overrides under ~/.config/agentic-senior-core/projects/ and verify installed hosts.",
    ],
    [
      "asc preview & asc dedup",
      "Run zero-dependency headless Chromium CDP audits (--audit, --scroll, --mobile) in OS tmpdir and jscpd Rule-of-Three clone scans.",
    ],
    [
      "ascx",
      "Passes short outputs verbatim to protect LLM prompt caches, filters noisy runs into a single-line footer, and logs SHA-256 raw tees on failures.",
    ],
  ],
} as const;

export default function Documentation() {
  const [active, setActive] = useState<keyof typeof groups>("Rules");

  return (
    <section id="docs" className="section" aria-label="Documentation">
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 28 }}>
          <h2 className="heading-lg" style={{ marginBottom: 14 }}>
            Rules, skills, and hosts.
          </h2>
          <p className="text-lead">
            The source repository documents portability, hooks, configuration,
            and verified citations directly. Inspect what ships in the package.
          </p>
        </div>

        <div className="grid-12" style={{ alignItems: "start" }}>
          <ul className="col-5 neo-card doc-links-list">
            {docs.map(([title, body, href], index) => (
              <li key={title} className="doc-link-item">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-link-anchor"
                >
                  <div
                    className="label-mono"
                    style={{ color: "var(--accent-violet)" }}
                  >
                    Manual 0{index + 1}
                  </div>
                  <h3 className="heading-md" style={{ marginTop: 8 }}>
                    {title}
                  </h3>
                  <p className="text-body" style={{ marginTop: 8 }}>
                    {body}
                  </p>
                </a>
              </li>
            ))}
          </ul>

          <div className="col-7 neo-card" style={{ padding: 20 }}>
            <div
              className="tab-list"
              role="tablist"
              aria-label="Reference categories"
              style={{ marginBottom: 20 }}
            >
              {(Object.keys(groups) as Array<keyof typeof groups>).map(
                (key) => (
                  <button
                    type="button"
                    key={key}
                    id={`docs-tab-${key}`}
                    role="tab"
                    aria-selected={key === active}
                    aria-controls="docs-tabpanel"
                    onClick={() => setActive(key)}
                    className="tab-btn"
                  >
                    {key}
                  </button>
                ),
              )}
            </div>

            <div
              id="docs-tabpanel"
              role="tabpanel"
              aria-labelledby={`docs-tab-${active}`}
              style={{ display: "flex", flexDirection: "column" }}
            >
              {groups[active].map(([name, body], idx) => (
                <div
                  key={name}
                  className="ledger-item"
                  style={{
                    paddingInline: 4,
                    paddingBlock: 16,
                    borderTop:
                      idx > 0 ? "2px solid var(--border-strong)" : "none",
                    borderBottom: "none",
                  }}
                >
                  <span className="badge badge-live">{name}</span>
                  <p className="text-body" style={{ marginTop: 10 }}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
