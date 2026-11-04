import { useEffect, useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

const INSTALL_COMMAND = "npm install -g @ryuenn3123/agentic-senior-core@latest";
const FALLBACK_VERSION = "v6.16.0";

type NpmLatestResponse = {
  version?: string;
};

function useNpmVersion() {
  const [version, setVersion] = useState(FALLBACK_VERSION);
  const [status, setStatus] = useState<"loading" | "live" | "fallback">(
    "loading",
  );

  useEffect(() => {
    const controller = new AbortController();

    fetch("https://registry.npmjs.org/@ryuenn3123/agentic-senior-core/latest", {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error("NPM registry unavailable");
        return res.json() as Promise<NpmLatestResponse>;
      })
      .then((data) => {
        if (!data.version) throw new Error("Missing package version");
        setVersion(`v${data.version}`);
        setStatus("live");
      })
      .catch((error) => {
        if ((error as Error).name === "AbortError") return;
        setVersion(FALLBACK_VERSION);
        setStatus("fallback");
      });

    return () => controller.abort();
  }, []);

  return { version, status };
}

export default function Hero() {
  const { version, status } = useNpmVersion();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(INSTALL_COMMAND);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="top"
      style={{
        minHeight: "calc(92dvh - 64px)",
        display: "flex",
        alignItems: "flex-start",
        paddingBlock: "clamp(44px, 7vw, 84px)",
      }}
    >
      <div className="container">
        <div className="grid-12" style={{ alignItems: "start" }}>
          <motion.div
            className="col-7"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42 }}
            style={{ display: "flex", flexDirection: "column", gap: 28 }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="badge badge-live">
                {status === "live"
                  ? "Live NPM"
                  : status === "loading"
                    ? "Loading NPM"
                    : "Fallback"}{" "}
                · {version}
              </span>
              <span className="badge badge-violet">23+ Hosts</span>
              <span className="badge">Plugin + Adapter</span>
            </div>

            <h1 className="display-hero">
              Agentic
              <br />
              Senior
              <br />
              Core
            </h1>

            <p className="text-lead">
              Universal AI coding rules for agents that need to stay small,
              secure, and maintainable. Install once for plugin hosts, or add
              one adapter file per IDE project.
            </p>

            <div
              className="btn-row"
              style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
            >
              <a className="btn btn-primary" href="#install">
                Install now
              </a>
              <a
                className="btn"
                href="https://github.com/fatidaprilian/Agentic-Senior-Core"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>

          <motion.aside
            className="col-5 neo-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.08 }}
            style={{
              padding: "clamp(20px, 3vw, 32px)",
              display: "flex",
              flexDirection: "column",
              gap: 20,
            }}
            aria-label="Quick install command"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                <span className="badge">NPM Package</span>
                <span className="badge badge-live">{version}</span>
              </div>
              <img
                src="/logo.png"
                alt="Agentic Senior Core Logo"
                width="48"
                height="48"
                style={{
                  width: 48,
                  height: 48,
                  objectFit: "cover",
                  border: "2px solid var(--border-strong)",
                  background: "var(--bg-surface)",
                }}
              />
            </div>

            <h2 className="heading-md">
              One global package, 23+ agent surfaces.
            </h2>
            <p className="text-body">
              Delivers native plugin hooks, project adapters, 6 on-demand skills,
              universal Git pre-commit enforcement, and ASCX output compression.
            </p>

            <div className="command-box">
              <code title={INSTALL_COMMAND}>{INSTALL_COMMAND}</code>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy install command"
              >
                {copied ? (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Check size={15} /> Copied
                  </span>
                ) : (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                    }}
                  >
                    <Copy size={15} /> Copy
                  </span>
                )}
              </button>
            </div>

            <div
              style={{
                borderTop: "2px solid var(--border-strong)",
                paddingTop: 16,
                display: "flex",
                flexDirection: "column",
                gap: 8,
              }}
            >
              <div
                className="label-mono"
                style={{ color: "var(--text-primary)" }}
              >
                Included Capabilities
              </div>
              <ul
                style={{
                  paddingInlineStart: 18,
                  color: "var(--text-muted)",
                  display: "grid",
                  gap: 6,
                  fontSize: "0.9rem",
                }}
              >
                <li>AGENTS.md core rules (~1.2k tokens)</li>
                <li>6 on-demand meta-skills (/asc, /asc-review, ...)</li>
                <li>Universal Git pre-commit hook (jscpd dedup)</li>
                <li>asc global, asc status, and ascx wrapper</li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
