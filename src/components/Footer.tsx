import { ExternalLink } from "lucide-react";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "../constants/release";
import { NATIVE_HOOK_HOST_COUNT } from "../data/hosts";
import { TOTAL_SKILL_COUNT } from "../data/skills";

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
              Universal rules, {TOTAL_SKILL_COUNT} domain skills, and{" "}
              {NATIVE_HOOK_HOST_COUNT}-host lifecycle hooks for AI coding
              agents. Zero project-root clutter by default.
            </p>
          </div>

          <ul className="col-5 footer-nav-list" aria-label="Footer navigation">
            <li>
              <a className="footer-link" href="#hooks">
                Hooks
              </a>
            </li>
            <li>
              <a className="footer-link" href="#hosts">
                Hosts
              </a>
            </li>
            <li>
              <a className="footer-link" href="#install">
                Install
              </a>
            </li>
            <li>
              <a
                className="footer-link"
                href={NPM_PACKAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>NPM</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a
                className="footer-link"
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>GitHub</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span className="mono-meta">© {year} MIT License · fatidaprilian</span>
          <span className="mono-meta">
            Synced with Agentic-Senior-Core {version}
          </span>
        </div>
      </div>
    </footer>
  );
}
