import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL } from "../constants/release";

type NavbarProps = {
  activeSection: string;
};

const NAV_LINKS = [
  { id: "benchmarks", href: "#benchmarks", label: "Benchmarks" },
  { id: "guards", href: "#guards", label: "How It Works" },
  { id: "compare", href: "#compare", label: "Code Standard" },
  { id: "workflows", href: "#workflows", label: "Workflows" },
  { id: "install", href: "#install", label: "Install" },
] as const;

export default function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const mobileWrapRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        mobileWrapRef.current &&
        event.target instanceof Node &&
        !mobileWrapRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <m.div
          className="scroll-progress-bar"
          style={{
            scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
          }}
        />
      </div>

      <header className="studio-edge-glass">
        <div className="studio-header-bar">
          <a href="#top" className="brand-lockup">
            <img
              src="/logo.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="brand-logo-img"
            />
            <span>Agentic Senior Core</span>
          </a>

          <nav className="header-nav-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                data-active={activeSection === item.id}
                className="header-nav-link"
              >
                {item.label}
              </a>
            ))}
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="header-nav-link tbs-link"
            >
              <span>GitHub</span>
              <DualDiagonalArrow size={13} />
            </a>
          </nav>

          <div ref={mobileWrapRef} className="mobile-menu-wrap">
            <button
              ref={menuButtonRef}
              type="button"
              className="mobile-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              {menuOpen ? (
                <X size={16} aria-hidden="true" />
              ) : (
                <Menu size={16} aria-hidden="true" />
              )}
            </button>

            <AnimatePresence>
              {menuOpen ? (
                <m.nav
                  id="mobile-nav-drawer"
                  aria-label="Mobile navigation"
                  className="mobile-menu-panel"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                >
                  {NAV_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      data-active={activeSection === item.id}
                      className="mobile-menu-row"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                    </a>
                  ))}
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-menu-row tbs-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>GitHub</span>
                    <DualDiagonalArrow size={13} />
                  </a>
                </m.nav>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  );
}
