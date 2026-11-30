import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowRight, ArrowUpRight, ShieldAlert } from "lucide-react";
import CopyCommand from "./CopyCommand";
import TelemetryStrip from "./TelemetryStrip";
import UnderlineTabs from "./UnderlineTabs";
import { GITHUB_REPO_URL, INSTALL_COMMAND } from "../constants/release";
import { INTERCEPT_MOMENTS, type InterceptMoment } from "../data/hooks";

const INTERCEPT_TABS = INTERCEPT_MOMENTS.map((item) => ({
  id: item.id,
  label: item.tabLabel,
}));

export default function Hero() {
  const [activeMomentId, setActiveMomentId] =
    useState<InterceptMoment["id"]>("before-run");

  const activeMoment =
    INTERCEPT_MOMENTS.find((item) => item.id === activeMomentId) ??
    INTERCEPT_MOMENTS[0];

  const verdictBadgeClass =
    activeMoment.verdictTone === "accent"
      ? "badge badge-accent"
      : activeMoment.verdictTone === "amber"
        ? "badge badge-amber"
        : "badge badge-live";

  return (
    <section id="top" className="hero-section" aria-label="Overview">
      <div className="container hero-content">
        <div className="studio-colophon">
          <div className="mono-meta">
            Claude Code / Antigravity / Codex / Cursor / OpenCode + 18 more
          </div>
        </div>

        <h1 className="display-hero">
          <m.span
            className="hero-line-mask"
            initial={{ y: 12, opacity: 0.88 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            Stop AI coding agents
          </m.span>
          <m.span
            className="hero-line-mask"
            initial={{ y: 12, opacity: 0.88 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.34,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            from shipping <em className="serif-italic">slop or secrets.</em>
          </m.span>
        </h1>

        <div className="grid-12 hero-editorial-split">
          <div className="col-6">
            <p className="text-lead mt-0">
              One npm plugin and CLI for Claude Code, Cursor, Codex,
              Antigravity, and 18+ editors—blocking unsafe commands, catching
              security and UI defects on edit, and holding turn stop until tests
              pass.
            </p>

            <div className="hero-cta-row">
              <a className="btn btn-primary" href="#install">
                <span>Start Setup</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a
                className="btn-link"
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Inspect Source on GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-command-wrap">
              <CopyCommand
                command={INSTALL_COMMAND}
                label="Copy global install command"
              />
            </div>
          </div>

          <aside
            className="col-6 studio-specimen"
            aria-label="Runtime enforcement examples"
          >
            <div className="specimen-plate-header">
              <span className="mono-meta">
                Plate {activeMoment.index} — {activeMoment.hookStage}
              </span>
              <span className="mono-meta">{activeMoment.ruleMeta}</span>
            </div>

            <AnimatePresence mode="wait">
              <m.div
                key={activeMoment.id}
                id="hero-intercept-panel"
                role="tabpanel"
                aria-labelledby={`hero-tab-${activeMoment.id}`}
                className="intercept-body"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <div className="intercept-attempt">
                  <div className="mono-meta">{activeMoment.attemptLabel}</div>
                  <pre className="intercept-code">
                    <code>{activeMoment.attemptSnippet}</code>
                  </pre>
                </div>

                <div className="intercept-verdict-row">
                  <span className={verdictBadgeClass}>
                    <ShieldAlert size={12} aria-hidden="true" />
                    <span>{activeMoment.verdict}</span>
                  </span>
                  <p className="text-body">{activeMoment.summary}</p>
                </div>
              </m.div>
            </AnimatePresence>

            <div className="specimen-footer">
              <UnderlineTabs
                tabs={INTERCEPT_TABS}
                activeId={activeMoment.id}
                onSelect={setActiveMomentId}
                ariaLabel="Inspect runtime enforcement moments"
                layoutId="hero-intercept-tab"
                idPrefix="hero-tab"
                panelId="hero-intercept-panel"
                className="specimen-tabs"
              />
            </div>
          </aside>
        </div>

        <TelemetryStrip />
      </div>
    </section>
  );
}
