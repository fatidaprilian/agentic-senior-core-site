import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ChevronRight } from "lucide-react";
import { SKILLS_CATALOG } from "../data/skills";

export default function SkillsExplorer() {
  const [selectedCmd, setSelectedCmd] = useState(SKILLS_CATALOG[0].command);
  const activeSkill =
    SKILLS_CATALOG.find((skill) => skill.command === selectedCmd) ??
    SKILLS_CATALOG[0];

  return (
    <section
      id="skills"
      className="section"
      aria-label="8 Orthogonal Domain Skills"
    >
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">
            7 default skills +{" "}
            <em className="serif-italic">1 opt-in pentest.</em>
          </h2>
          <p className="text-lead">
            Always-on rules stay compact at 65 lines. Deeper domain workflows
            load on demand via natural-language keyword matching or explicit
            slash commands.
          </p>
        </div>

        <div className="grid-12 grid-align-start">
          <ul
            className="col-5 skills-roster"
            role="tablist"
            aria-label="Available ASC skills"
          >
            {SKILLS_CATALOG.map((skill) => {
              const isSelected = skill.command === activeSkill.command;
              return (
                <li key={skill.command} className="skills-roster-item">
                  <button
                    type="button"
                    role="tab"
                    id={`skill-tab-${skill.command.slice(1)}`}
                    aria-selected={isSelected}
                    aria-controls="skill-inspector-panel"
                    className="skills-roster-btn"
                    onClick={() => setSelectedCmd(skill.command)}
                  >
                    <div>
                      <div className="row-inline">
                        <code className="skill-cmd-code">{skill.command}</code>
                        {skill.optIn ? (
                          <span className="badge badge-amber">Opt-In</span>
                        ) : null}
                      </div>
                      <div className="mono-meta mt-xs">
                        {skill.title} · {skill.domain}
                      </div>
                    </div>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            id="skill-inspector-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeSkill.command.slice(1)}`}
            className="col-7 panel skills-inspector"
          >
            <AnimatePresence mode="wait">
              <m.div
                key={activeSkill.command}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="stack-md"
              >
                <div className="row-between">
                  <span className="badge badge-live">{activeSkill.domain}</span>
                  <span className="mono-meta">
                    {activeSkill.optIn
                      ? "Explicit invocation only (disable-model-invocation: true)"
                      : "Default active · Natural language + slash command"}
                  </span>
                </div>

                <div>
                  <h3 className="heading-md">{activeSkill.title}</h3>
                  <p className="text-body mt-sm">{activeSkill.summary}</p>
                </div>

                <div className="divider-top">
                  <div className="mono-meta">Operational Mechanism</div>
                  <p className="text-body text-ink mt-xs">
                    {activeSkill.mechanism}
                  </p>
                </div>

                <div className="divider-top">
                  <div className="mono-meta">Loaded References</div>
                  <ul className="ref-chip-list">
                    {activeSkill.references.map((refPath) => (
                      <li key={refPath} className="badge">
                        {refPath}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="skill-prompt-box">
                  <span className="text-accent" aria-hidden="true">
                    &gt;{" "}
                  </span>
                  {activeSkill.examplePrompt}
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
