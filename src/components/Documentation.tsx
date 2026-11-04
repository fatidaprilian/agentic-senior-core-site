import { useState } from "react";
import { motion } from "motion/react";

const docs = [
  [
    "Installation & Hosts",
    "Setup guide for Claude Code, Antigravity IDE, Cursor, Copilot, Zed, and 23+ hosts with pre-commit gates.",
    "https://github.com/fatidaprilian/Agentic-Senior-Core/blob/main/docs/INSTALLATION.md",
  ],
  [
    "Architecture & Hooks",
    "Dual-layer enforcement: SessionStart hooks, PreToolUse hard-blocks, skills, and token reduction benchmarks.",
    "https://github.com/fatidaprilian/Agentic-Senior-Core/blob/main/docs/architecture.md",
  ],
] as const;

const groups = {
  Rules: [
    ["Decision ladder", "Reuse first, use standard tools, then write the smallest working code."],
    ["Security floor", "Validate boundaries, protect secrets, authorize resources, and avoid unsafe shell/query interpolation."],
    ["Testing stance", "Cover business behavior, boundary failures, edge cases, and critical data paths."],
    ["Response style", "Keep answers compact while preserving exact paths, commands, errors, risks, and validation status."],
  ],
  Skills: [
    ["/asc & /asc-develop", "Repository meta, configuration, debt ledger, feature engineering, and clean refactoring."],
    ["/asc-review", "Adversarial code review, OWASP ASVS v5, Agentic Risk (ASI01-ASI10), and clone dedup."],
    ["/asc-test", "Testing baseline enforcement, TDD reproduction, and E2E/UAT verification checklists."],
    ["/asc-reference & /asc-ui", "API design, SQL optimization, Docker resilience, UI/UX anti-slop, and WCAG AA standards."],
  ],
  Hosts: [
    ["Claude Code", "Plugin hooks load AGENTS.md at SessionStart/SubagentStart with PreToolUse protection."],
    ["Antigravity IDE", "Native extension loads core rules with mechanical decision: deny hard-blocking."],
    ["Cursor & Copilot", "Instruction rules file in project root coupled with universal Git pre-commit enforcement."],
    ["23+ AI Tools", "Universal coverage for Windsurf, Codex, Kiro, Cline, Zed, Roo, Continue, and OpenHands."],
  ],
  Utilities: [
    ["asc global --all", "One-command global setup across all detected tools on your workstation."],
    ["asc status", "Detect installed AI hosts, active hooks, and verify enforcement status."],
    ["asc install-git-hook", "Install native Git pre-commit hook that blocks duplicate code via jscpd."],
    ["ascx", "Compress noisy test/build output while preserving exit code and raw evidence safety tee."],
  ],
} as const;

export default function Documentation() {
  const [active, setActive] = useState<keyof typeof groups>("Rules");

  return (
    <section id="docs" className="section" aria-label="Documentation">
      <div className="container">
        <div style={{ maxWidth: 720, marginBottom: 28 }}>
          <h2
            className="heading-lg"
            style={{ marginBottom: 14 }}
          >
            Rules, skills, and hosts.
          </h2>
          <p className="text-lead">
            The source repository documents portability and architecture directly.
            Use these references to inspect what ships in the npm package.
          </p>
        </div>

        <div className="grid-12">
          <div className="col-5" style={{ display: "grid", gap: 14 }}>
            {docs.map(([title, body, href], index) => (
              <motion.a
                key={title}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-card"
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.22, delay: index * 0.04 }}
                style={{ padding: 18, textDecoration: "none" }}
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
              </motion.a>
            ))}
          </div>

          <div className="col-7 neo-card" style={{ padding: 20 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 10,
                marginBottom: 20,
              }}
            >
              {(Object.keys(groups) as Array<keyof typeof groups>).map(
                (key) => (
                  <button
                    type="button"
                    key={key}
                    onClick={() => setActive(key)}
                    className={key === active ? "btn btn-primary" : "btn"}
                    style={{ minHeight: 40, padding: "8px 12px" }}
                  >
                    {key}
                  </button>
                ),
              )}
            </div>

            <div style={{ display: "flex", flexDirection: "column" }}>
              {groups[active].map(([name, body], idx) => (
                <div
                  key={name}
                  className="ledger-item"
                  style={{
                    paddingInline: 4,
                    paddingBlock: 16,
                    borderTop: idx > 0 ? "2px solid var(--border-strong)" : "none",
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
