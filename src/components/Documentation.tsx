import { useState } from "react";
import { GITHUB_REPO_URL } from "../constants/release";

const docs = [
  [
    "Installation & Hosts",
    "Setup commands and 4-tier enforcement matrix across Claude Code, Antigravity, Codex, Cursor, OpenCode, and 18+ editors.",
    `${GITHUB_REPO_URL}/blob/main/docs/INSTALLATION.md`,
  ],
  [
    "Architecture & Hooks",
    "Two-tier architecture, 5-host lifecycle hooks, 8 domain skills, codebase profiling, and prompt-cache safety.",
    `${GITHUB_REPO_URL}/blob/main/docs/architecture.md`,
  ],
  [
    "Configuration & Profiles",
    "Zero-footprint out-of-repo profiles, repo-identity storage, asc insights/learn privacy controls, and ASC_CACHE_SAFE=1.",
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
      "Zero-footprint & Writing",
      "Keep team repo roots free of .asc/ or .agents/ files by default, store overrides out of repo, and enforce direct human commit and PR prose without AI boilerplate.",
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
      "Tier 1 native plugin (hooks.json) with SessionStart, PreInvocation, PreToolUse, PostInvocation, and Stop verification plus Scope Drift gates across App, IDE, and CLI.",
    ],
    [
      "Claude Code & Codex CLI",
      "Tier 1 plugins (.claude-plugin/ hooks/hooks.json and .codex-plugin/ hooks/codex-hooks.json with apply_patch and commandWindows) via marketplace or asc global.",
    ],
    [
      "Cursor, OpenCode & Copilot CLI",
      "Cursor Tier 1 hooks (beforeShellExecution, preToolUse, postToolUse), OpenCode V2 setup(ctx) and Kilo JS plugins (Tier 2), plus Copilot CLI hooks (copilot-hooks.json).",
    ],
    [
      "Gemini CLI & Editor Adapters",
      "Native Gemini CLI extension (gemini-extension.json) and Hermes (plugin.yaml), plus global rules or single-file adapters for Windsurf/Devin, Cline, Kiro, Continue, Zed, Aider, Roo Code, and OpenHands.",
    ],
  ],
  Utilities: [
    [
      "asc global, adapter & status",
      "Install rules globally across detected hosts (add --with-git-hook for pre-commit dedup), emit per-repo adapters, and inspect 4-tier host detection.",
    ],
    [
      "asc doctor & asc profile",
      "Verify hook manifests with live latency dry-runs via asc doctor; scan stack, layers, and imports (asc profile --scan) and store solo/team-guest overrides out of repo by Repo Identity.",
    ],
    [
      "asc insights & asc learn",
      "Track per-repo 3-outcome gate precision and git reverts, auto-demote noisy non-security rules, toggle learning (off/on/clear/shadow), and promote context-free rules across >= 2 repos.",
    ],
    [
      "ascx, asc preview & asc dedup",
      "Polyglot cache-safe ascx (npm, tsc, pytest, go test, cargo test) with SHA-256 failure tees, headless Chromium CDP asc preview, and jscpd clone scans.",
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
