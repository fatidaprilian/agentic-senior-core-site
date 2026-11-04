import { motion } from "motion/react";

const features = [
  {
    code: "PLUG-001",
    title: "Plugin-tier delivery",
    body: "Claude Code, Antigravity IDE, Copilot CLI, Gemini CLI, Cursor, Windsurf, Zed, Devin, and 23+ hosts get native plugin, extension, or adapter surfaces.",
    metric: "23+ hosts",
  },
  {
    code: "CORE-001",
    title: "Decision ladder core",
    body: "AGENTS.md stays around 1,200 tokens: Decision Ladder, OWASP ASVS v5 security floor, testing baseline, and compact response style active on every turn.",
    metric: "~1.2k tokens",
  },
  {
    code: "SKIL-001",
    title: "6 on-demand skills",
    body: "Deep review, development, test, reference, UI engineering, and repository governance procedures load only when invoked via /asc-* meta-commands.",
    metric: "6 skills",
  },
  {
    code: "HOOK-001",
    title: "Deterministic git gate",
    body: "Universal Git pre-commit hook runs jscpd token-level dedup & typed ESLint auto-fix; ascx wrapper compresses noisy test and build logs by 80-90%.",
    metric: "mechanical",
  },
];

export default function Features() {
  return (
    <section id="features" className="section" aria-label="Capabilities">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.3 }}
          style={{ maxWidth: 680, marginBottom: 28 }}
        >
          <h2
            className="heading-lg"
            style={{ marginBottom: 14 }}
          >
            Universal Capabilities
          </h2>
          <p className="text-lead">
            Dual-enforcement architecture: lightweight rules always on,
            6 meta-skills on demand, universal Git pre-commit gating, and
            token-aware command compression.
          </p>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 20,
          }}
        >
          {features.map((feature, index) => (
            <motion.article
              key={feature.code}
              className="neo-card"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.25, delay: index * 0.04 }}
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
                <span className="badge badge-live" style={{ minHeight: 24, fontSize: "0.68rem" }}>
                  {feature.metric}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
