import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import CopyCommand from "./CopyCommand";
import { DualDiagonalArrow } from "./StudioIcons";
import { GITHUB_REPO_URL } from "../constants/release";
import {
  INSTALL_PRESETS,
  UNINSTALL_STEPS,
  type InstallPreset,
} from "../data/hosts";

export default function Installation() {
  const [presetId, setPresetId] = useState<InstallPreset["id"]>("all");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldReduceMotion = useReducedMotion();

  const activePreset =
    INSTALL_PRESETS.find((item) => item.id === presetId) ?? INSTALL_PRESETS[0];

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % INSTALL_PRESETS.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + INSTALL_PRESETS.length) % INSTALL_PRESETS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = INSTALL_PRESETS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    const nextPreset = INSTALL_PRESETS[nextIndex];
    if (!nextPreset) return;
    setPresetId(nextPreset.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="install"
      className="band-white band-pad"
      aria-label="Quick Start"
    >
      <div className="studio-container stack-lg">
        <div className="grid-12 grid-align-start">
          <div className="col-5 stack-md">
            <div className="section-header-block">
              <h2 className="heading-studio">
                Install globally without repo clutter
              </h2>
              <p className="lead-studio">{activePreset.summary}</p>
            </div>

            <div
              className="underline-tabs"
              role="tablist"
              aria-label="Choose editor setup"
            >
              {INSTALL_PRESETS.map((preset, index) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    key={preset.id}
                    type="button"
                    role="tab"
                    id={`install-tab-${preset.id}`}
                    aria-selected={isSelected}
                    aria-controls="install-stepper-panel"
                    tabIndex={isSelected ? 0 : -1}
                    className="underline-tab-btn"
                    onClick={() => setPresetId(preset.id)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                  >
                    <span>{preset.label}</span>
                    {isSelected ? (
                      <m.span
                        layoutId="install-host-underline"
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

            <div className="zero-footprint-box stack-sm">
              <div className="heading-item">Single-command updates</div>
              <p className="body-studio" style={{ fontSize: "0.92rem" }}>
                Running asc update pulls the latest release, refreshes only
                editors you already configured, and prunes retired asc-* skill
                folders without touching custom skills.
              </p>
            </div>
          </div>

          <div
            id="install-stepper-panel"
            role="tabpanel"
            aria-labelledby={`install-tab-${activePreset.id}`}
            className="col-7"
          >
            <AnimatePresence mode="wait">
              <m.ol
                key={activePreset.id}
                className="install-stepper"
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                {activePreset.steps.map((step) => (
                  <li key={step.number} className="install-step">
                    <span className="mono-studio ink-accent">
                      {step.number}
                    </span>
                    <div className="install-step-content">
                      <div>
                        <h3 className="heading-item">{step.title}</h3>
                        <p className="body-studio" style={{ marginTop: "4px" }}>
                          {step.body}
                        </p>
                      </div>
                      <CopyCommand command={step.command} />
                    </div>
                  </li>
                ))}
              </m.ol>
            </AnimatePresence>
          </div>
        </div>

        <div className="section-subblock grid-12 grid-align-start">
          <div className="col-5 stack-md">
            <div className="section-header-block">
              <h3 className="heading-sub">
                Uninstall without touching your config
              </h3>
              <p className="body-studio">
                Remove ASC files and hooks from your workspace or global setup
                without affecting your custom skills, sibling plugins, or other
                rules.
              </p>
            </div>
            <p className="body-studio" style={{ fontSize: "0.92rem" }}>
              Add <code className="mono-studio">--purge-data</code> to also
              clear local preferences and caches. Marketplace installs can be
              removed directly via{" "}
              <code className="mono-studio">claude plugin uninstall</code> or{" "}
              <code className="mono-studio">codex plugin uninstall</code>.
            </p>
          </div>

          <div className="col-7">
            <ol className="install-stepper">
              {UNINSTALL_STEPS.map((step) => (
                <li key={step.number} className="install-step">
                  <span className="mono-studio ink-accent">{step.number}</span>
                  <div className="install-step-content">
                    <div>
                      <h4 className="heading-item">{step.title}</h4>
                      <p className="body-studio" style={{ marginTop: "4px" }}>
                        {step.body}
                      </p>
                    </div>
                    <CopyCommand command={step.command} />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="row-between install-docs-row">
          <p className="body-studio" style={{ maxWidth: "56ch" }}>
            Raw benchmark logs, editor capability notes, and rule citations live
            in the source repository.
          </p>
          <div className="row-inline" style={{ gap: "24px", flexWrap: "wrap" }}>
            <a
              href={`${GITHUB_REPO_URL}/blob/main/benchmarks/RESULTS.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary-link"
            >
              <span>Full Benchmark Report</span>
              <DualDiagonalArrow size={14} />
            </a>
            <a
              href={`${GITHUB_REPO_URL}/blob/main/docs/INSTALLATION.md`}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary-link"
            >
              <span>Full Documentation</span>
              <DualDiagonalArrow size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
