const features = [
  {
    code: "PLUG-001",
    title: "Plugin + adapter delivery",
    body: "Ships one universal bundle for native plugin hosts (Claude Code, Antigravity, Codex CLI, Copilot CLI, Gemini CLI, OpenCode, Hermes) plus global and per-project adapters across 23+ editors.",
    metric: "plugin + adapter",
  },
  {
    code: "CORE-001",
    title: "65-line canonical core",
    body: "Always-on rules (~1.5k tokens) enforce the Claim Evaluation Protocol, 6-step Decision Ladder, OWASP/CWE security floor, DTO isolation, and zero-footprint repo hygiene.",
    metric: "~1.5k tokens",
  },
  {
    code: "SKIL-001",
    title: "7 default + 1 opt-in skill",
    body: "On-demand workflows for /asc, /asc-develop, /asc-review, /asc-test, /asc-backend, /asc-deploy, and /asc-ui, plus opt-in /asc-pentest for authorized DAST.",
    metric: "8 skills",
  },
  {
    code: "HOOK-001",
    title: "Mechanical hooks & CLI",
    body: "5-host PreToolUse, Post-Edit (46 slop + OWASP checks), and Stop Scope Drift gates, plus codebase profiling, evidence learning (asc insights/learn), asc doctor, asc preview, and polyglot ascx.",
    metric: "deterministic",
  },
];

export default function Features() {
  return (
    <section id="features" className="section" aria-label="Capabilities">
      <div className="container">
        <div style={{ maxWidth: 680, marginBottom: 28 }}>
          <h2 className="heading-lg" style={{ marginBottom: 14 }}>
            Universal Capabilities
          </h2>
          <p className="text-lead">
            Two-tier enforcement architecture: 65-line always-on rules, 8 domain
            skills on demand, 5-host lifecycle hooks, and zero-footprint
            profiling and learning.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 20,
          }}
        >
          {features.map((feature, index) => (
            <article
              key={feature.code}
              className="neo-card"
              style={{
                padding: 22,
                minHeight: 260,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                  alignItems: "start",
                }}
              >
                <span
                  className={
                    index % 2 === 0 ? "badge badge-violet" : "badge badge-live"
                  }
                >
                  {feature.code}
                </span>
                <span className="label-mono">0{index + 1}</span>
              </div>
              <h3
                className="heading-md"
                style={{ marginTop: 24, marginBottom: 12 }}
              >
                {feature.title}
              </h3>
              <p className="text-body">{feature.body}</p>
              <div
                style={{
                  marginTop: "auto",
                  paddingTop: 14,
                  borderTop: "2px solid var(--border-strong)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span className="label-mono" style={{ color: "var(--text-muted)" }}>
                  Specification
                </span>
                <span
                  className="badge badge-live"
                  style={{ minHeight: 24, fontSize: "0.68rem" }}
                >
                  {feature.metric}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
