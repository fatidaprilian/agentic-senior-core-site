import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import {
  DECISION_LADDER,
  WITHOUT_ASC_LINES,
  WITHOUT_DIAGNOSTICS,
  WITH_ASC_LINES,
  WITH_DIAGNOSTICS,
} from "../data/hooks";

type DiffMode = "with" | "without";

const DIFF_TABS: Array<{ id: DiffMode; label: string }> = [
  { id: "without", label: "Without ASC" },
  { id: "with", label: "With ASC" },
];

export default function CodeCraftSection() {
  const [mode, setMode] = useState<DiffMode>("with");
  const [selectedIssueId, setSelectedIssueId] = useState<string>(
    "parameterized",
  );
  const shouldReduceMotion = useReducedMotion();

  const isWithAsc = mode === "with";
  const lines = isWithAsc ? WITH_ASC_LINES : WITHOUT_ASC_LINES;
  const diagnostics = isWithAsc ? WITH_DIAGNOSTICS : WITHOUT_DIAGNOSTICS;
  const activeDiagnostic =
    diagnostics.find((item) => item.id === selectedIssueId) ?? diagnostics[0];

  const handleModeChange = (nextMode: DiffMode) => {
    setMode(nextMode);
    setSelectedIssueId(
      nextMode === "with" ? WITH_DIAGNOSTICS[0].id : WITHOUT_DIAGNOSTICS[0].id,
    );
  };

  return (
    <section
      id="compare"
      className="band-gallery band-pad"
      aria-label="Code Standard and Decision Ladder"
    >
      <div className="studio-container stack-lg">
        <div className="row-between" style={{ alignItems: "flex-end" }}>
          <div className="stack-sm" style={{ maxWidth: "660px" }}>
            <h2 className="heading-studio">
              Same prompt.{" "}
              <span className="ink-soft">Different standard.</span>
            </h2>
            <p className="lead-studio">
              Compare a typical unguarded agent endpoint against the output
              enforced when rules and post-edit checks are active.
            </p>
          </div>

          <div
            className="underline-tabs"
            role="tablist"
            aria-label="Code comparison mode"
          >
            {DIFF_TABS.map((tab) => {
              const isSelected = tab.id === mode;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`diff-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls="code-diff-panel"
                  className="underline-tab-btn"
                  onClick={() => handleModeChange(tab.id)}
                >
                  <span>{tab.label}</span>
                  {isSelected ? (
                    <m.span
                      layoutId="diff-mode-underline"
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
        </div>

        <m.div
          className="code-workbench"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.2, 0.65, 0.3, 1] }}
        >
          <div className="code-workbench-header">
            <span className="mono-studio">POST /users · Route handler</span>
            <span
              className={
                isWithAsc
                  ? "flat-stamp flat-stamp-void"
                  : "flat-stamp flat-stamp-void-crimson"
              }
            >
              {isWithAsc ? "HARDENED" : "UNGUARDED"}
            </span>
          </div>

          <div
            id="code-diff-panel"
            role="tabpanel"
            aria-labelledby={`diff-tab-${mode}`}
            className="code-lines"
          >
            {lines.map((line) => {
              const isFocused =
                line.issueId !== undefined &&
                line.issueId === activeDiagnostic?.id;
              return (
                <div
                  key={`${mode}-${line.num}`}
                  className="code-line"
                  data-highlighted={!isWithAsc && isFocused}
                  data-highlighted-safe={isWithAsc && isFocused}
                >
                  <span className="code-num">{line.num}</span>
                  <code>{line.text}</code>
                </div>
              );
            })}
          </div>

          <div className="diagnostic-bar">
            <div className="diagnostic-chips">
              {diagnostics.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="diagnostic-chip"
                  aria-pressed={activeDiagnostic?.id === item.id}
                  onClick={() => setSelectedIssueId(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            {activeDiagnostic ? (
              <p className="body-void">{activeDiagnostic.note}</p>
            ) : null}
          </div>
        </m.div>

        <div className="tbs-axis-divider" aria-hidden="true">
          <span className="mono-studio">+</span>
          <div className="tbs-axis-line" />
          <span className="mono-studio">6-STEP DECISION LADDER</span>
          <div className="tbs-axis-line" />
          <span className="mono-studio">+</span>
        </div>

        <div className="stack-md">
          <div className="stack-sm" style={{ maxWidth: "560px" }}>
            <h3 className="heading-sub">Think before writing code.</h3>
            <p className="body-studio">
              Every session walks a strict six-step decision ladder so agents
              reuse what exists before creating new abstractions.
            </p>
          </div>

          <ol className="ladder-table-list">
            {DECISION_LADDER.map((item) => (
              <li key={item.step} className="ladder-table-row">
                <span className="mono-studio ink-crimson">{item.step}</span>
                <span className="heading-item">{item.question}</span>
                <span className="body-studio">{item.action}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
