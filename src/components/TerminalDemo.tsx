import { useState } from "react";
import { motion } from "motion/react";

type CliTab = "status" | "doctor" | "ascx";

const statusLines = [
  "$ asc status",
  "Agentic Senior Core -- Host Status",
  "",
  "  [x] Claude Code        [Tier 1 plugin]  detected",
  "      Install: claude plugin marketplace add fatidaprilian/Agentic-Senior-Core && claude plugin install agentic-senior-core@agentic-senior-core (or asc global --claude)",
  "  [x] Antigravity        [Tier 1 plugin]  detected",
  "      Install: agy plugin install https://github.com/fatidaprilian/Agentic-Senior-Core.git",
  "  [x] Codex CLI          [Tier 1 plugin]  detected",
  "      Install: codex plugin marketplace add fatidaprilian/Agentic-Senior-Core (or asc global --codex)",
  "  [x] OpenCode           [Tier 2 plugin]  detected",
  "      Install: asc global --opencode (or asc adapter --opencode)",
  "  [x] Cursor             [Tier 1 adapter] detected",
  "      Install: asc adapter --cursor",
  "",
  "Capability tiers: Tier 1=Full Hooks | Tier 2=JS Plugin | Tier 3=Skills Only | Tier 4=Instruction Only.",
  'Hosts without runtime hooks (Tier 3/4) should install git hooks via "asc install-git-hook".',
];

const doctorLines = [
  "$ asc doctor",
  "Agentic Senior Core — Doctor",
  "",
  "  [PASS] manifest:rules/agentic-senior-core.md OK",
  "  [PASS] manifest:hooks.json      OK",
  "  [PASS] hook:agy-pre-tool-deny   OK (18.4ms)",
  "  [PASS] hook:claude-pre-compact  OK (16.1ms)",
  "  [PASS] hook:cursor-pre-shell    OK (15.7ms)",
  "  [PASS] hook:codex-apply-patch   OK (17.2ms)",
  "  [PASS] config:root              ~/.config/agentic-senior-core (profile=solo)",
  "",
  "Summary: 17 passed, 0 warnings, 0 failed | Hook dry-run total: 164.2ms",
];

const ascxLines = [
  "$ ascx npm test",
  "PASS tests/adapter.test.mjs",
  "PASS tests/ascx-polyglot-adapters.test.mjs",
  "PASS tests/host-parity.test.mjs",
  "# tests 142 | pass 142 | fail 0",
  "",
  "[ascx: npm-test | exit 0 | 4820->434t (-91%)]",
];

const tabs: Array<{ id: CliTab; label: string }> = [
  { id: "status", label: "asc status" },
  { id: "doctor", label: "asc doctor" },
  { id: "ascx", label: "ascx" },
];

export default function TerminalDemo() {
  const [activeTab, setActiveTab] = useState<CliTab>("status");
  const lines =
    activeTab === "status"
      ? statusLines
      : activeTab === "doctor"
        ? doctorLines
        : ascxLines;

  return (
    <section id="demo" className="section" aria-label="CLI Demo">
      <div className="container">
        <div className="grid-12" style={{ alignItems: "start" }}>
          <div className="col-5">
            <h2 className="heading-lg" style={{ marginBottom: 14 }}>
              Setup checks and quieter output.
            </h2>
            <p className="text-lead">
              <code>asc status</code> lists detected hosts by capability tier,{" "}
              <code>asc doctor</code> runs live hook dry-runs with latency
              timing, and <code>ascx</code> filters verbose runs across{" "}
              <code>npm</code>, <code>tsc</code>, <code>pytest</code>,{" "}
              <code>go test</code>, and <code>cargo test</code> while preserving
              prompt caches.
            </p>
            <div
              className="tab-list"
              role="tablist"
              aria-label="CLI sample mode"
              style={{ marginTop: 24 }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`cli-tab-${tab.id}`}
                  aria-selected={activeTab === tab.id}
                  aria-controls="cli-tabpanel"
                  className="tab-btn"
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            id="cli-tabpanel"
            role="tabpanel"
            aria-labelledby={`cli-tab-${activeTab}`}
            className="col-7 neo-card"
            style={{ overflow: "hidden", minWidth: 0 }}
          >
            <div
              style={{
                padding: "14px 18px",
                borderBottom: "3px solid var(--border-strong)",
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
                background: "var(--bg-muted)",
              }}
            >
              <span className="label-mono">CLI sample</span>
              <span
                className={
                  activeTab === "ascx"
                    ? "badge badge-violet"
                    : "badge badge-live"
                }
              >
                {activeTab === "status"
                  ? "STATUS"
                  : activeTab === "doctor"
                    ? "DOCTOR"
                    : "ASCX"}
              </span>
            </div>
            <pre className="terminal-body">
              {lines.map((line, index) => (
                <motion.div
                  key={`${activeTab}-${index}`}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16, delay: index * 0.03 }}
                  style={{
                    color:
                      line.startsWith("  [x]") ||
                      line.startsWith("  [PASS]") ||
                      line.startsWith("[ascx:")
                        ? "var(--accent-live)"
                        : "inherit",
                  }}
                >
                  {line || " "}
                </motion.div>
              ))}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
