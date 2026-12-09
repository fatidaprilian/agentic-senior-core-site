import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL } from "../constants/release";

type NavbarProps = {
  activeSection: string;
};

const INDEX_LINKS = [
  { id: "top", num: "01", href: "#top", label: "Overview" },
  { id: "guards", num: "02", href: "#guards", label: "Lifecycle Guards" },
  { id: "compare", num: "03", href: "#compare", label: "Code Standard" },
  { id: "workflows", num: "04", href: "#workflows", label: "Workflows & Editors" },
  { id: "install", num: "05", href: "#install", label: "Quick Start" },
] as const;

export default function Navbar({ activeSection }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const popoverWrapRef = useRef<HTMLDivElement | null>(null);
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
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        popoverWrapRef.current &&
        event.target instanceof Node &&
        !popoverWrapRef.current.contains(event.target)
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
              alt="Agentic Senior Core"
              width={26}
              height={26}
              className="brand-logo-img"
            />
            <span>ASC®</span>
            <span className="brand-name-full ink-soft">
              AGENTIC-SENIOR-CORE
            </span>
          </a>

          <div ref={popoverWrapRef} className="header-actions">
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="header-link tbs-link"
            >
              <span>GitHub</span>
              <DualDiagonalArrow size={13} />
            </a>

            <button
              type="button"
              className="index-toggle"
              aria-expanded={menuOpen}
              aria-controls="studio-index-popover"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>INDEX [05]</span>
              <span className="index-plus-icon" aria-hidden="true">
                +
              </span>
            </button>

            <AnimatePresence>
              {menuOpen ? (
                <m.nav
                  id="studio-index-popover"
                  aria-label="Section index"
                  className="index-menu-panel"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -10, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -8, scale: 0.96 }
                  }
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {INDEX_LINKS.map((item) => {
                    const isActive =
                      activeSection === item.id ||
                      (activeSection === "" && item.id === "top");
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        data-active={isActive}
                        className="index-menu-row"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span>{item.label}</span>
                        <span className="mono-studio">{item.num}</span>
                      </a>
                    );
                  })}
                </m.nav>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </header>
    </>
  );
}
