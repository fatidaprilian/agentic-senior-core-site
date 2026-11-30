import { ExternalLink } from "lucide-react";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "../constants/release";

export default function Footer({ version }: { version: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="grid-12 grid-align-start">
          <div className="col-7">
            <div className="row-inline">
              <img
                src="/logo.png"
                alt="Agentic Senior Core"
                width={26}
                height={26}
                className="brand-logo"
              />
              <span className="heading-md">Agentic-Senior-Core</span>
            </div>
            <p className="text-body footer-desc mt-sm">
              Universal rules, 8 domain skills, and 5-host lifecycle hooks for
              AI coding agents. Zero project-root clutter by default.
            </p>
          </div>

          <div className="col-5 footer-links">
            <a className="btn" href="#hooks">
              Hooks
            </a>
            <a className="btn" href="#hosts">
              Hosts
            </a>
            <a className="btn" href="#install">
              Install
            </a>
            <a
              className="btn"
              href={NPM_PACKAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>NPM</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              className="btn"
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="mono-meta">(c) {year} MIT License · fatidaprilian</span>
          <span className="mono-meta">
            Synced with Agentic-Senior-Core {version}
          </span>
        </div>
      </div>
    </footer>
  );
}
