import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import CopyCommand from "./CopyCommand";
import { HOST_MATRIX, type HostTier } from "../data/hosts";
import { SKILLS_CATALOG } from "../data/skills";
import { filterHosts } from "../utils/hostFilter";

type TierFilter = "all" | HostTier;

const TIER_FILTERS: Array<{ id: TierFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: 1, label: "Full Hooks" },
  { id: 2, label: "JS Plugin" },
  { id: 3, label: "Skills" },
  { id: 4, label: "Adapter" },
];

export default function WorkflowsAndHostsSection() {
  const [selectedCmd, setSelectedCmd] = useState(SKILLS_CATALOG[0].command);
  const [matrixOpen, setMatrixOpen] = useState(false);
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [query, setQuery] = useState("");
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const activeSkill =
    SKILLS_CATALOG.find((skill) => skill.command === selectedCmd) ??
    SKILLS_CATALOG[0];
  const filteredHosts = filterHosts(HOST_MATRIX, tierFilter, query);

  const handleWorkflowKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (SKILLS_CATALOG.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % SKILLS_CATALOG.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + SKILLS_CATALOG.length) % SKILLS_CATALOG.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = SKILLS_CATALOG.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const targetSkill = SKILLS_CATALOG[nextIndex];
    if (!targetSkill) return;
    setSelectedCmd(targetSkill.command);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="workflows"
      className="band-paper band-pad"
      aria-label="Workflows and Supported Editors"
    >
      <div className="studio-container stack-lg">
        <div className="stack-md">
          <div className="stack-sm" style={{ maxWidth: "660px" }}>
            <h2 className="heading-studio">
              Focused workflows,{" "}
              <span className="ink-soft">loaded on demand.</span>
            </h2>
            <p className="lead-studio">
              Core rules stay lean across every turn. Specialized domain
              workflows activate automatically when needed—or explicitly by
              slash command.
            </p>
          </div>

          <div className="grid-12 grid-align-start">
            <ul
              className="col-5 workflow-roster"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Domain workflows"
            >
              {SKILLS_CATALOG.map((skill, index) => {
                const isSelected = skill.command === activeSkill.command;
                return (
                  <li key={skill.command} role="none">
                    <button
                      ref={(el) => {
                        buttonRefs.current[index] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`wf-tab-${skill.command.slice(1)}`}
                      aria-selected={isSelected}
                      aria-controls="workflow-preview-panel"
                      tabIndex={isSelected ? 0 : -1}
                      className="wf-row-btn"
                      onClick={() => setSelectedCmd(skill.command)}
                      onKeyDown={(event) => handleWorkflowKeyDown(event, index)}
                    >
                      <div className="row-inline" style={{ minWidth: 0 }}>
                        <span
                          className={
                            isSelected
                              ? "mono-studio ink-crimson"
                              : "mono-studio ink-soft"
                          }
                        >
                          {skill.num}
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div className="row-inline">
                            <code className="mono-studio">{skill.command}</code>
                            {skill.optIn ? (
                              <span className="flat-stamp flat-stamp-crimson">
                                OPT-IN
                              </span>
                            ) : null}
                          </div>
                          <div
                            className="body-studio"
                            style={{ fontSize: "0.8rem" }}
                          >
                            {skill.title} · {skill.domain}
                          </div>
                        </div>
                      </div>
                      <span
                        className={
                          isSelected
                            ? "mono-studio ink-crimson"
                            : "mono-studio ink-soft"
                        }
                        aria-hidden="true"
                      >
                        ↗
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div
              id="workflow-preview-panel"
              role="tabpanel"
              aria-labelledby={`wf-tab-${activeSkill.command.slice(1)}`}
              className="col-7 workflow-preview-card"
            >
              <AnimatePresence mode="wait">
                <m.div
                  key={activeSkill.command}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                  }
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="stack-md"
                >
                  <div className="row-between">
                    <span className="flat-stamp">{activeSkill.domain}</span>
                    <span className="mono-studio ink-soft">
                      {activeSkill.optIn
                        ? "Explicit slash invocation only"
                        : "Active automatically + slash command"}
                    </span>
                  </div>

                  <div className="stack-sm">
                    <h3 className="heading-sub">{activeSkill.title}</h3>
                    <p className="body-studio">{activeSkill.summary}</p>
                  </div>

                  <div
                    className="stack-sm"
                    style={{
                      paddingTop: "16px",
                      borderTop: "1px solid var(--st-hairline-light)",
                    }}
                  >
                    <div className="mono-studio ink-soft">EXAMPLE PROMPT</div>
                    <div className="prompt-well">
                      <span className="ink-crimson-void" aria-hidden="true">
                        &gt;{" "}
                      </span>
                      {activeSkill.examplePrompt}
                    </div>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div
          className="stack-md"
          style={{
            paddingTop: "48px",
            borderTop: "1px solid var(--st-hairline-light)",
          }}
        >
          <div className="stack-sm" style={{ maxWidth: "600px" }}>
            <h3 className="heading-sub">
              Works across the tools you already use.
            </h3>
            <p className="body-studio">
              Native lifecycle hooks where editors support them, paired with
              clean adapters and Git fallbacks everywhere else.
            </p>
          </div>

          <div
            className="marquee-viewport"
            aria-label="Supported AI coding editors"
          >
            <div className="marquee-track">
              {[...HOST_MATRIX, ...HOST_MATRIX].map((host, idx) => (
                <span key={`${host.name}-${idx}`} className="marquee-item">
                  <span>{host.name}</span>
                  <span className="mono-studio ink-crimson" aria-hidden="true">
                    /
                  </span>
                </span>
              ))}
            </div>
          </div>

          <details
            className="matrix-details"
            open={matrixOpen}
            onToggle={(event) => setMatrixOpen(event.currentTarget.open)}
          >
            <summary>
              <span>
                Inspect full editor compatibility matrix &amp; setup commands
              </span>
              <span className="mono-studio ink-crimson">
                {matrixOpen ? "COLLAPSE −" : "EXPAND +"}
              </span>
            </summary>

            {matrixOpen ? (
              <div className="matrix-body">
                <div className="matrix-controls">
                  <div
                    className="row-inline"
                    style={{ flexWrap: "wrap" }}
                    role="group"
                    aria-label="Filter editors by capability tier"
                  >
                    {TIER_FILTERS.map((filter) => {
                      const isSelected = filter.id === tierFilter;
                      return (
                        <button
                          key={String(filter.id)}
                          type="button"
                          className="filter-rect-btn"
                          aria-pressed={isSelected}
                          onClick={() => setTierFilter(filter.id)}
                        >
                          {filter.label}
                        </button>
                      );
                    })}
                  </div>

                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Filter editors..."
                    aria-label="Filter editors"
                    className="search-underline-input"
                  />
                </div>

                <div
                  className="matrix-table-wrap"
                  style={{ overflowX: "auto" }}
                >
                  {filteredHosts.length === 0 ? (
                    <div
                      className="stack-sm"
                      style={{ padding: "32px", alignItems: "center" }}
                    >
                      <p className="body-studio">No matching editors found.</p>
                      <button
                        type="button"
                        className="copy-text-btn"
                        onClick={() => {
                          setTierFilter("all");
                          setQuery("");
                        }}
                      >
                        RESET FILTERS
                      </button>
                    </div>
                  ) : (
                    <table className="matrix-table">
                      <thead>
                        <tr>
                          <th scope="col">Editor</th>
                          <th scope="col">Integration</th>
                          <th scope="col">Setup Command</th>
                          <th scope="col" style={{ textAlign: "right" }}>
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredHosts.map((host) => (
                          <tr key={host.name}>
                            <td
                              style={{ fontWeight: 500, whiteSpace: "nowrap" }}
                            >
                              {host.name}
                            </td>
                            <td
                              className="ink-soft"
                              style={{ whiteSpace: "nowrap" }}
                            >
                              {host.delivery} · {host.tierLabel}
                            </td>
                            <td>
                              <code className="mono-studio">
                                {host.installCmd}
                              </code>
                            </td>
                            <td style={{ textAlign: "right" }}>
                              <CopyCommand
                                variant="inline"
                                command={host.installCmd}
                                label={`Copy setup command for ${host.name}`}
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ) : null}
          </details>
        </div>
      </div>
    </section>
  );
}
