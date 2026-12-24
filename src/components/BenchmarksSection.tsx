import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL } from "../constants/release";
import { BENCHMARK_TABS, type BenchmarkTabId } from "../data/benchmarks";

export default function BenchmarksSection() {
  const [activeTabId, setActiveTabId] =
    useState<BenchmarkTabId>("context-protection");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeTab =
    BENCHMARK_TABS.find((tab) => tab.id === activeTabId) ?? BENCHMARK_TABS[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % BENCHMARK_TABS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + BENCHMARK_TABS.length) % BENCHMARK_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = BENCHMARK_TABS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const nextTab = BENCHMARK_TABS[nextIndex];
    if (!nextTab) return;
    setActiveTabId(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="benchmarks"
      className="band-void band-pad"
      aria-label="Benchmarks"
    >
      <div className="studio-container stack-lg">
        <div className="section-header-block">
          <h2 className="heading-studio">
            Measured in real coding sessions.
          </h2>
          <p className="lead-void">
            Paired runs across long debugging threads, core refactoring, and
            adversarial safety checks show lower token waste and higher test
            reliability without relaxing security.
          </p>
        </div>

        <div
          className="underline-tabs underline-tabs-void"
          role="tablist"
          aria-label="Benchmark categories"
        >
          {BENCHMARK_TABS.map((tab, index) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                key={tab.id}
                type="button"
                role="tab"
                id={`bench-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls="benchmark-panel"
                tabIndex={isSelected ? 0 : -1}
                className="underline-tab-btn underline-tab-btn-void"
                onClick={() => setActiveTabId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span>{tab.label}</span>
                {isSelected ? (
                  <m.span
                    layoutId="benchmark-tab-underline"
                    className="underline-tab-bar underline-tab-bar-void"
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

        <AnimatePresence mode="wait">
          <m.div
            key={activeTab.id}
            id="benchmark-panel"
            role="tabpanel"
            aria-labelledby={`bench-tab-${activeTab.id}`}
            className="stack-lg"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="body-void" style={{ maxWidth: "68ch" }}>
              {activeTab.subtitle}
            </p>

            <dl
              className="stat-strip stat-strip-void"
              aria-label={`${activeTab.label} summary`}
            >
              {activeTab.summaryStats.map((stat) => (
                <div key={stat.label} className="stat-cell">
                  <dt className="stat-label">{stat.label}</dt>
                  <dd className="stat-value ink-accent-void">{stat.value}</dd>
                  <dd className="stat-detail">{stat.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="table-scroll" style={{ overflowX: "auto" }}>
              <table className="data-table">
                <thead>
                  <tr>
                    {activeTab.columns.map((col, colIdx) => (
                      <th
                        key={col}
                        scope="col"
                        className={
                          activeTab.numericColumnIndices.includes(colIdx)
                            ? "num-col"
                            : undefined
                        }
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeTab.rows.map((row) => (
                    <tr key={`${row.task}-${row.context}`}>
                      <td style={{ fontWeight: 500 }}>{row.task}</td>
                      <td style={{ color: "var(--st-ink-void-muted)" }}>
                        {row.context}
                      </td>
                      {row.cells.map((cell, cellIdx) => {
                        const colIdx = cellIdx + 2;
                        return (
                          <td
                            key={`${row.task}-${row.context}-${colIdx}`}
                            className={
                              activeTab.numericColumnIndices.includes(colIdx)
                                ? "num-col"
                                : undefined
                            }
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <p className="methodology-note">{activeTab.methodologyNote}</p>
              <a
                href={`${GITHUB_REPO_URL}/blob/main/benchmarks/RESULTS.md`}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-secondary-link cta-secondary-void"
              >
                <span>Full Benchmark Report</span>
                <DualDiagonalArrow size={14} />
              </a>
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
