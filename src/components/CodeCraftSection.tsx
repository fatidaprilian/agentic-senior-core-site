import { useRef, useState } from "react";
import { m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import UnderlineTabs from "./UnderlineTabs";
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
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(
    "parameterized",
  );
  const ladderRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ladderRef,
    offset: ["start 80%", "end 60%"],
  });
  const railScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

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
      id="how"
      className="section"
      aria-label="Decision Ladder and Code Quality"
    >
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">
            The 6-step Decision Ladder in practice.
          </h2>
          <p className="text-lead">
            Every active session applies a strict 6-step filter before writing
            code, while PostInvocation hooks verify input validation, password
            hashing, SQL parameterization, and DTO isolation.
          </p>
        </div>

        <div className="grid-12 grid-align-start">
          <div className="col-7 code-diff-panel">
            <div className="code-diff-header">
              <div className="row-inline">
                {isWithAsc ? (
                  <ShieldCheck
                    size={16}
                    className="text-live"
                    aria-hidden="true"
                  />
                ) : (
                  <ShieldAlert
                    size={16}
                    className="text-accent"
                    aria-hidden="true"
                  />
                )}
                <span className="mono-meta text-terminal">
                  POST /users endpoint · README comparison
                </span>
              </div>

              <UnderlineTabs
                tabs={DIFF_TABS}
                activeId={mode}
                onSelect={handleModeChange}
                ariaLabel="Code comparison mode"
                layoutId="diff-mode"
                idPrefix="diff-tab"
                panelId="code-diff-panel"
              />
            </div>

            <div
              id="code-diff-panel"
              className="code-lines"
              role="tabpanel"
              aria-labelledby={`diff-tab-${mode}`}
              aria-label="Code snippet"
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
                <div className="mono-meta text-terminal">
                  {activeDiagnostic.note}
                </div>
              ) : null}
            </div>
          </div>

          <div ref={ladderRef} className="col-5 ladder-wrap">
            <div className="ladder-rail-bg" aria-hidden="true" />
            <m.div
              className="ladder-rail-fill"
              aria-hidden="true"
              style={{
                scaleY: shouldReduceMotion ? scrollYProgress : railScale,
              }}
            />
            <ol className="ladder-list">
              {DECISION_LADDER.map((item) => (
                <li key={item.step} className="ladder-step">
                  <span className="ladder-dot" aria-hidden="true" />
                  <div className="mono-meta">Step {item.step}</div>
                  <h3 className="heading-sm mt-xs">{item.question}</h3>
                  <p className="text-body mt-xs">{item.action}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
