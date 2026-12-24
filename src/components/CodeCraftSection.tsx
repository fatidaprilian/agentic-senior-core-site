import { useRef, useState, type KeyboardEvent } from "react";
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
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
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

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % DIFF_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + DIFF_TABS.length) % DIFF_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = DIFF_TABS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = DIFF_TABS[nextIndex];
    if (!nextTab) return;
    handleModeChange(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="compare"
      className="band-gallery band-pad"
      aria-label="Code Standard and Decision Ladder"
    >
      <div className="studio-container stack-lg">
        <div className="row-between" style={{ alignItems: "flex-end" }}>
          <div className="section-header-block">
            <h2 className="heading-studio">
              Same prompt.{" "}
              <span className="ink-soft">Different standard.</span>
            </h2>
            <p className="lead-studio">
              Compare an unguarded agent endpoint against the code produced when
              rules and post-edit checks are active.
            </p>
          </div>

          <div
            className="underline-tabs"
            role="tablist"
            aria-label="Code comparison mode"
          >
            {DIFF_TABS.map((tab, index) => {
              const isSelected = tab.id === mode;
              return (
                <button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`diff-tab-${tab.id}`}
                  aria-selected={isSelected}
                  aria-controls="code-diff-panel"
                  tabIndex={isSelected ? 0 : -1}
                  className="underline-tab-btn"
                  onClick={() => handleModeChange(tab.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span>{tab.label}</span>
                  {isSelected ? (
                    <m.span
                      layoutId="diff-mode-underline"
                      className="underline-tab-bar"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }
                      }
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <div className="code-workbench">
          <div className="code-workbench-header">
            <span className="mono-studio">POST /users · Route handler</span>
            <span
              className={
                isWithAsc
                  ? "status-label-void"
                  : "status-label-void status-label-danger"
              }
            >
              {isWithAsc ? "With ASC active" : "Default agent output"}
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
        </div>

        <div className="section-subblock stack-md">
          <div className="section-header-block">
            <h3 className="heading-sub">Think before writing code.</h3>
            <p className="body-studio">
              Every session walks a six-step decision ladder so agents reuse
              what exists before adding new files or dependencies.
            </p>
          </div>

          <ol className="ladder-table-list">
            {DECISION_LADDER.map((item) => (
              <li key={item.step} className="ladder-table-row">
                <span className="mono-studio ink-accent">{item.step}</span>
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
