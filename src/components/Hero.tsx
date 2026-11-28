import { ExternalLink } from "lucide-react";
import CopyCommand from "./CopyCommand";
import { GITHUB_REPO_URL, INSTALL_COMMAND } from "../constants/release";
import type { NpmVersionStatus } from "../hooks/useNpmVersion";

type HeroProps = {
  version: string;
  status: NpmVersionStatus;
};

export default function Hero({ version, status }: HeroProps) {
  const statusLabel =
    status === "live"
      ? "Live NPM"
      : status === "loading"
        ? "Checking NPM"
        : "Compiled";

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
          <div
            className="col-7"
            style={{ display: "flex", flexDirection: "column", gap: 28 }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <span className="badge badge-live">
                {statusLabel} · {version}
              </span>
              <span className="badge badge-violet">Plugin + Adapter</span>
              <span className="badge">8 Skills</span>
            </div>

            <h1 className="display-hero">
              Agentic
              <br />
              Senior
              <br />
              Core
            </h1>

            <p className="text-lead">
              Engineering rules, 8 domain skills, and 5-host lifecycle hooks for
              AI coding agents. Install globally with zero project files, or
              emit one adapter per IDE project.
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
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub <ExternalLink size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            className="col-5 neo-card"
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
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  alignItems: "center",
                  flexWrap: "wrap",
                }}
              >
                <span className="badge">NPM Package</span>
                <span className="badge badge-live">Zero-Footprint</span>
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
              One global package, plugin + adapter delivery.
            </h2>
            <p className="text-body">
              Ships 65-line canonical core rules, 7 default skills plus opt-in
              pentest, 5-host lifecycle hooks, codebase profiling, evidence
              learning, and polyglot ascx filtering.
            </p>

            <CopyCommand
              command={INSTALL_COMMAND}
              label="Copy install command"
            />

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
                <li>65-line canonical core rules (~1.5k tokens)</li>
                <li>7 default skills + opt-in /asc-pentest</li>
                <li>5-host hooks: Antigravity, Claude, Codex, Cursor, OpenCode</li>
                <li>asc doctor, profile, insights, learn, preview &amp; ascx</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
