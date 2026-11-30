import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ShieldAlert, Terminal } from "lucide-react";
import UnderlineTabs from "./UnderlineTabs";
import {
  HOOK_STAGES,
  SIMULATOR_SCENARIOS,
  type HookStageId,
} from "../data/hooks";

const SIMULATOR_TABS = SIMULATOR_SCENARIOS.map((item) => ({
  id: item.id,
  label: item.label,
}));

export default function Features() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(
    SIMULATOR_SCENARIOS[0].id,
  );
  const [manualStageId, setManualStageId] = useState<HookStageId | null>(null);

  const activeScenario =
    SIMULATOR_SCENARIOS.find((item) => item.id === selectedScenarioId) ??
    SIMULATOR_SCENARIOS[0];
  const highlightedStageId = manualStageId ?? activeScenario.stageId;
  const activeStage =
    HOOK_STAGES.find((stage) => stage.id === highlightedStageId) ??
    HOOK_STAGES[0];

  const handleSelectScenario = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setManualStageId(null);
  };

  return (
    <section
      id="hooks"
      className="section"
      aria-label="Mechanical Hook Pipeline"
    >
      <div className="container">
        <div className="section-header">
          <h2 className="heading-lg">
            Why hooks instead of{" "}
            <em className="serif-italic">prompts alone.</em>
          </h2>
          <p className="text-lead">
            Prompt rules fade over long coding sessions. Deterministic Node.js
            lifecycle gates intercept tool calls before execution, inspect
            diff-scoped file edits afterward, and hold turn completion until
            verification passes.
          </p>
        </div>

        <div className="pipeline-grid" role="list" aria-label="Hook stages">
          {HOOK_STAGES.map((stage) => {
            const isSelected = stage.id === highlightedStageId;
            const isIntercepted = stage.id === activeScenario.stageId;
            return (
              <button
                key={stage.id}
                type="button"
                role="listitem"
                className="pipeline-node"
                data-active={isSelected}
                data-intercepted={isIntercepted}
                onClick={() => setManualStageId(stage.id)}
                aria-pressed={isSelected}
              >
                <div className="pipeline-node-head">
                  <span className="mono-meta">Stage {stage.index}</span>
                  {isIntercepted ? (
                    <span className="badge badge-accent">Intercepts</span>
                  ) : (
                    <span className="badge">Active</span>
                  )}
                </div>
                <h3 className="heading-sm">{stage.name}</h3>
                <div className="mono-meta">{stage.trigger}</div>
              </button>
            );
          })}
        </div>

        <div className="simulator-panel">
          <div className="simulator-toolbar">
            <div>
              <div className="heading-sm">Guardrail Simulator</div>
              <div className="mono-meta">{activeStage.summary}</div>
            </div>
            <UnderlineTabs
              tabs={SIMULATOR_TABS}
              activeId={activeScenario.id}
              onSelect={handleSelectScenario}
              ariaLabel="Simulated agent actions"
              layoutId="sim-scenario"
              idPrefix="sim-tab"
              panelId="sim-tabpanel"
            />
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={activeScenario.id}
              id="sim-tabpanel"
              role="tabpanel"
              aria-labelledby={`sim-tab-${activeScenario.id}`}
              className="simulator-body"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="simulator-payload">
                <div className="row-inline text-terminal-muted">
                  <Terminal size={14} aria-hidden="true" />
                  <span>{activeScenario.targetLabel}</span>
                </div>
                <pre>{activeScenario.payload}</pre>
              </div>

              <div className="simulator-verdict">
                <div>
                  <div className="row-between mb-sm">
                    <span className="badge badge-accent">
                      <ShieldAlert size={13} aria-hidden="true" />
                      {activeScenario.verdict}
                    </span>
                    <span className="mono-meta">
                      Rule: {activeScenario.ruleId} · {activeScenario.latencyMs}
                    </span>
                  </div>
                  <p className="text-body text-ink">
                    {activeScenario.explanation}
                  </p>
                </div>

                <div className="divider-top row-between">
                  <span className="mono-meta">Host Coverage</span>
                  <span className="mono-meta">{activeStage.hosts}</span>
                </div>
              </div>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
