import { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import CopyCommand from "./CopyCommand";
import { DualDiagonalArrow, HorizontalSwapArrow } from "./StudioIcons";
import { INSTALL_COMMAND } from "../constants/release";
import { INTERCEPT_MOMENTS, type InterceptMoment } from "../data/hooks";

export default function Hero() {
  const [activeMomentId, setActiveMomentId] =
    useState<InterceptMoment["id"]>("before-run");
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: showcaseRef,
    offset: ["start 92%", "end 15%"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    restDelta: 0.001,
  });

  const frameScale = useTransform(smoothScroll, [0, 0.55], [0.96, 1]);
  const imageScale = useTransform(smoothScroll, [0, 1], [1.06, 1]);
  const imageY = useTransform(smoothScroll, [0, 1], [-12, 12]);

  const activeMoment =
    INTERCEPT_MOMENTS.find((item) => item.id === activeMomentId) ??
    INTERCEPT_MOMENTS[0];

  const verdictLabel =
    activeMoment.verdictTone === "danger"
      ? "DENIED"
      : activeMoment.verdictTone === "amber"
        ? "FLAGGED"
        : "HELD";

  const verdictStampClass =
    activeMoment.verdictTone === "danger"
      ? "flat-stamp flat-stamp-crimson"
      : "flat-stamp";

  return (
    <section id="top" className="band-paper hero-band" aria-label="Overview">
      <div className="studio-container">
        <h1 className="display-studio-hero">
          <m.span
            style={{ display: "block" }}
            initial={shouldReduceMotion ? false : { y: 14, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.36, ease: [0.2, 0.65, 0.3, 1] }}
          >
            Keep AI coding agents
          </m.span>
          <m.span
            className="ink-soft"
            style={{ display: "block" }}
            initial={shouldReduceMotion ? false : { y: 14, opacity: 0.92 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.38,
              delay: shouldReduceMotion ? 0 : 0.05,
              ease: [0.2, 0.65, 0.3, 1],
            }}
          >
            from shipping{" "}
            <span className="ink-crimson">slop or secrets.</span>
          </m.span>
        </h1>

        <div className="grid-12 hero-subrow">
          <div className="col-7">
            <p className="lead-studio">
              Runtime lifecycle hooks and practical engineering standards for
              Claude Code, Antigravity, Codex, Cursor, and your everyday
              editors.
            </p>
            <div className="hero-copy-wrap">
              <CopyCommand
                command={INSTALL_COMMAND}
                label="Copy global install command"
              />
            </div>
          </div>

          <div className="col-5 hero-cta-group">
            <a href="#install" className="btn-liquid">
              <span className="btn-liquid-wipe" aria-hidden="true" />
              <span className="btn-liquid-label">Quick Start</span>
              <span className="btn-liquid-disc" aria-hidden="true">
                <HorizontalSwapArrow size={15} />
              </span>
            </a>

            <a href="#compare" className="cta-dotted">
              <span>See Code Standard</span>
              <DualDiagonalArrow size={14} />
            </a>
          </div>
        </div>

        <m.div
          ref={showcaseRef}
          className="hero-banner-frame"
          style={shouldReduceMotion ? undefined : { scale: frameScale }}
        >
          <m.img
            src="/banner.jpg"
            alt="ASC — No slop anymore."
            className="hero-banner-img"
            style={
              shouldReduceMotion ? undefined : { scale: imageScale, y: imageY }
            }
          />
        </m.div>

        <div className="tbs-axis-divider" aria-hidden="true">
          <span className="mono-studio">+</span>
          <div className="tbs-axis-line" />
          <span className="mono-studio">RUNTIME INTERCEPT SPECIMEN</span>
          <div className="tbs-axis-line" />
          <span className="mono-studio">+</span>
        </div>

        <aside
          className="specimen-frame"
          aria-label="Runtime enforcement examples"
        >
          <div className="specimen-bar">
            <div
              className="underline-tabs"
              role="tablist"
              aria-label="Inspect runtime enforcement moments"
            >
              {INTERCEPT_MOMENTS.map((moment) => {
                const isSelected = moment.id === activeMoment.id;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    role="tab"
                    id={`hero-tab-${moment.id}`}
                    aria-selected={isSelected}
                    aria-controls="hero-intercept-panel"
                    className="underline-tab-btn"
                    onClick={() => setActiveMomentId(moment.id)}
                  >
                    <span>{moment.tabLabel}</span>
                    {isSelected ? (
                      <m.span
                        layoutId="hero-specimen-underline"
                        className="underline-tab-bar"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <span className={verdictStampClass}>{verdictLabel}</span>
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={activeMoment.id}
              id="hero-intercept-panel"
              role="tabpanel"
              aria-labelledby={`hero-tab-${activeMoment.id}`}
              className="specimen-body"
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="grid-12 grid-align-center">
                <div className="col-7 specimen-code-well">
                  <div className="mono-studio" style={{ color: "#9b9ba3" }}>
                    {activeMoment.attemptLabel}
                  </div>
                  <pre>
                    <code>{activeMoment.attemptSnippet}</code>
                  </pre>
                </div>
                <div className="col-5 stack-sm">
                  <div className="mono-studio ink-crimson">
                    {activeMoment.hookStage} · {activeMoment.verdict}
                  </div>
                  <p className="body-studio">{activeMoment.summary}</p>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </aside>
      </div>
    </section>
  );
}
