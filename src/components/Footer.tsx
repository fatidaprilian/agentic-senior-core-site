import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL, NPM_PACKAGE_URL } from "../constants/release";

export default function Footer({ version }: { version: string }) {
  const footerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const wordmarkY = useTransform(scrollYProgress, [0, 0.45], [18, 0]);
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.3], [0.65, 1]);

  const year = new Date().getFullYear();

  return (
    <footer ref={footerRef} className="studio-footer" aria-label="Footer">
      <div className="studio-container">
        <div className="footer-top-row">
          <div className="row-inline" style={{ gap: "12px" }}>
            <img
              src="/logo.png"
              alt="Agentic Senior Core"
              width={28}
              height={28}
              className="brand-logo-img"
            />
            <div className="stack-sm" style={{ gap: "2px" }}>
              <span className="heading-item">Agentic-Senior-Core</span>
              <span className="mono-studio ink-soft">
                © {year} MIT License · fatidaprilian · {version}
              </span>
            </div>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            <a className="footer-link" href="#guards">
              Guards
            </a>
            <a className="footer-link" href="#compare">
              Compare
            </a>
            <a className="footer-link" href="#workflows">
              Workflows
            </a>
            <a
              className="footer-link tbs-link"
              href={NPM_PACKAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>NPM</span>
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

        <div className="footer-monument" aria-hidden="true">
          <m.div
            className="footer-wordmark"
            style={
              shouldReduceMotion
                ? undefined
                : { y: wordmarkY, opacity: wordmarkOpacity }
            }
          >
            <span>
              ASC<span className="ink-crimson">®</span>
            </span>
            <span
              className="mono-studio ink-soft"
              style={{
                fontWeight: 400,
                letterSpacing: "0.06em",
                paddingBottom: "10px",
              }}
            >
              NO SLOP ANYMORE.
            </span>
          </m.div>
        </div>
      </div>
    </footer>
  );
}
