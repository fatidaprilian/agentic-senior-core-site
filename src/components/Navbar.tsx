import { useEffect, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { GITHUB_REPO_URL } from "../constants/release";

type NavbarProps = {
  shortVersion: string;
  activeSection: string;
};

const NAV_LINKS = [
  { id: "how", href: "#how", label: "Code" },
  { id: "hooks", href: "#hooks", label: "Hooks" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "benchmarks", href: "#benchmarks", label: "Benchmarks" },
  { id: "hosts", href: "#hosts", label: "Hosts" },
  { id: "install", href: "#install", label: "Install" },
  { id: "docs", href: "#docs", label: "Docs" },
] as const;

function GitHubMark({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4" />
    </svg>
  );
}

export default function Navbar({ shortVersion, activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar" aria-label="Primary navigation">
        <div className="navbar-inner">
          <a href="#top" className="brand-link">
            <img
              src="/logo.png"
              alt="Agentic Senior Core"
              width={26}
              height={26}
              className="brand-logo"
            />
            <span>Agentic-Senior-Core</span>
            <span className="badge badge-live">{shortVersion}</span>
          </a>

          <div className="nav-links">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className="nav-link"
                  data-active={isActive}
                >
                  <span>{link.label}</span>
                  {isActive ? (
                    <m.span
                      layoutId="nav-active-pill"
                      className="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open GitHub repository"
              title="GitHub repository"
              className="icon-btn"
            >
              <GitHubMark size={18} />
            </a>
            <ThemeToggle />
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={18} aria-hidden="true" />
              ) : (
                <Menu size={18} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="scroll-progress-track" aria-hidden="true">
          <m.div
            className="scroll-progress-bar"
            style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
          />
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                <span>{link.label}</span>
                <span className="mono-meta">#{link.id}</span>
              </a>
            ))}
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
