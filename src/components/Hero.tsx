import { m, useReducedMotion } from "motion/react";
import CopyCommand from "./CopyCommand";
import { DualDiagonalArrow, HorizontalSwapArrow } from "./StudioIcons";
import { INSTALL_COMMAND } from "../constants/release";
import { HERO_HIGHLIGHTS } from "../data/benchmarks";
import { TOTAL_HOST_COUNT } from "../data/hosts";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <section id="top" className="band-paper hero-band" aria-label="Overview">
      <div className="studio-container">
        <h1 className="display-studio-hero">
          <m.span
            style={{ display: "block" }}
            initial={shouldReduceMotion ? false : { y: 12, opacity: 0.94 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.34, ease: [0.2, 0.65, 0.3, 1] }}
          >
            Keep AI coding agents
          </m.span>
          <m.span
            className="ink-soft"
            style={{ display: "block" }}
            initial={shouldReduceMotion ? false : { y: 12, opacity: 0.94 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.36,
              delay: shouldReduceMotion ? 0 : 0.04,
              ease: [0.2, 0.65, 0.3, 1],
            }}
          >
            from shipping{" "}
            <span className="ink-accent">slop or secrets.</span>
          </m.span>
        </h1>

        <div className="grid-12 hero-subrow">
          <div className="col-7">
            <p className="lead-studio">
              Engineering rules and runtime hooks for Claude Code, Google
              Antigravity, Codex CLI, Cursor, OpenCode, and{" "}
              {TOTAL_HOST_COUNT - 5} more editors.
            </p>
            <div className="hero-copy-wrap">
              <CopyCommand
                command={INSTALL_COMMAND}
                label="Copy global install command"
              />
            </div>
          </div>

          <div className="col-5 hero-cta-group">
            <a href="#install" className="btn-primary-studio">
              <span>Install ASC</span>
              <span className="btn-primary-disc" aria-hidden="true">
                <HorizontalSwapArrow size={15} />
              </span>
            </a>

            <a href="#benchmarks" className="cta-secondary-link">
              <span>Read Benchmarks</span>
              <DualDiagonalArrow size={14} />
            </a>
          </div>
        </div>

        <dl className="stat-strip" aria-label="Measured highlights">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="stat-cell">
              <dt className="stat-label">{item.label}</dt>
              <dd className="stat-value">{item.value}</dd>
              <dd className="stat-detail">{item.detail}</dd>
            </div>
          ))}
        </dl>

        <div className="hero-banner-frame">
          <img
            src="/banner.jpg"
            alt="Agentic Senior Core banner illustrating blocked SECRET, empty catch {}, and git push cards beside the caption ASC — No slop anymore."
            width={1280}
            height={640}
            fetchPriority="high"
            decoding="async"
            className="hero-banner-img"
          />
        </div>
      </div>
    </section>
  );
}
