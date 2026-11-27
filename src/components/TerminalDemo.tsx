import { useState } from "react";
import { motion } from "motion/react";

type CliTab = "status" | "ascx";

const statusLines = [
  "$ asc status",
  "Agentic Senior Core -- Host Status",
  "",
  "  [x] Claude Code        (plugin)   detected",
  "      Install: claude plugin add fatidaprilian/Agentic-Senior-Core",
  "  [x] Antigravity        (plugin)   detected",
  "      Install: agy plugin install https://github.com/fatidaprilian/Agentic-Senior-Core.git",
  "  [x] OpenCode           (plugin)   detected",
  "      Install: asc global --opencode (or asc adapter --opencode)",
  "  [x] Cursor             (adapter)  detected",
  "      Install: asc adapter --cursor",
  "",
  "Plugin hosts get always-on rules via SessionStart hook.",
  'Adapter hosts need one file per project via "asc adapter".',
];

const ascxLines = [
  "$ ascx npm test",
  "PASS tests/adapter.test.mjs",
  "PASS tests/ascx-runtime.test.mjs",
  "PASS tests/host-parity.test.mjs",
  "# tests 142 | pass 142 | fail 0",
  "",
  "[ascx: npm-test | exit 0 | 4820->434t (-91%)]",
];

const tabs: Array<{ id: CliTab; label: string }> = [
  { id: "status", label: "asc status" },
  { id: "ascx", label: "ascx" },
];

export default function TerminalDemo() {
  const [activeTab, setActiveTab] = useState<CliTab>("status");
  const lines = activeTab === "status" ? statusLines : ascxLines;

  return (
    <section id="demo" className="section" aria-label="CLI Demo">
      <div className="container">
        <div className="grid-12" style={{ alignItems: "start" }}>
          <div className="col-5">
            <h2 className="heading-lg" style={{ marginBottom: 14 }}>
              Setup checks and quieter output.
            </h2>
            <p className="text-lead">
              <code>asc status</code> lists detected hosts and exact install
              commands. <code>ascx</code> passes short outputs verbatim for
              prompt-cache safety and filters verbose runs into a compact
              single-line footer.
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
                  activeTab === "status"
                    ? "badge badge-live"
                    : "badge badge-violet"
                }
              >
                {activeTab === "status" ? "STATUS" : "ASCX"}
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
                      line.startsWith("  [x]") || line.startsWith("[ascx:")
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
