import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "../constants/release";

export default function Footer({ version }: { version: string }) {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="studio-footer" aria-label="Footer">
      <div className="studio-container">
        <div className="footer-top-row">
          <div className="row-inline" style={{ gap: "12px" }}>
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="brand-logo-img"
            />
            <div className="stack-sm" style={{ gap: "2px" }}>
              <span className="heading-item">Agentic Senior Core</span>
              <span className="mono-studio ink-soft">
                © {year} MIT License · fatidaprilian · {version}
              </span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a className="footer-link" href="#benchmarks">
              Benchmarks
            </a>
            <a className="footer-link" href="#guards">
              How It Works
            </a>
            <a className="footer-link" href="#compare">
              Code Standard
            </a>
            <a className="footer-link" href="#workflows">
              Workflows
            </a>
            <a className="footer-link" href="#install">
              Install
            </a>
            <a
              className="footer-link tbs-link"
              href={NPM_PACKAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>npm</span>
              <DualDiagonalArrow size={13} />
            </a>
            <a
              className="footer-link tbs-link"
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <DualDiagonalArrow size={13} />
            </a>
          </nav>
        </div>

        <div className="footer-colophon" aria-hidden="true">
          <span className="footer-wordmark">
            Agentic Senior Core<span className="ink-accent">.</span>
          </span>
          <span className="mono-studio ink-soft">
            Engineering standards &amp; runtime hooks for AI coding agents
          </span>
        </div>
      </div>
    </footer>
  );
}
