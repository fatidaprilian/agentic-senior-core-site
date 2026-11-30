import { useState } from "react";
import { m } from "motion/react";
import { RotateCcw } from "lucide-react";
import CopyCommand from "./CopyCommand";
import UnderlineTabs from "./UnderlineTabs";
import { CLI_SAMPLES, type CliTabId } from "../data/skills";

const CLI_TABS = CLI_SAMPLES.map((sample) => ({
  id: sample.id,
  label: sample.label,
}));

function getLineColor(line: string): string {
  if (
    line.startsWith("  [x]") ||
    line.startsWith("  [PASS]") ||
    line.startsWith("[ascx:")
  ) {
    return "var(--accent-live)";
  }
  if (line.startsWith("  [WARN]")) {
    return "var(--accent-amber)";
  }
  if (line.startsWith("  [SHADOW]")) {
    return "var(--accent-violet)";
  }
  if (line.startsWith("$ ")) {
    return "var(--accent)";
  }
  return "inherit";
}

export default function TerminalDemo() {
  const [activeTab, setActiveTab] = useState<CliTabId>("status");
  const [replayCount, setReplayCount] = useState(0);

  const activeSample =
    CLI_SAMPLES.find((sample) => sample.id === activeTab) ?? CLI_SAMPLES[0];

  const handleSelectTab = (tabId: CliTabId) => {
    setActiveTab(tabId);
    setReplayCount((count) => count + 1);
  };

  return (
    <div id="demo" className="cli-subblock" aria-label="CLI Verification">
      <div className="grid-12 grid-align-start">
        <div className="col-5">
          <h3 className="heading-md">
            Setup checks, insights, and{" "}
            <em className="serif-italic">quieter logs.</em>
          </h3>
          <p className="text-body mt-sm">{activeSample.description}</p>

          <div className="mt-md mb-md">
            <UnderlineTabs
              tabs={CLI_TABS}
              activeId={activeSample.id}
              onSelect={handleSelectTab}
              ariaLabel="CLI command samples"
              layoutId="cli-tab"
              idPrefix="cli-tab"
              panelId="cli-tabpanel"
            />
          </div>

          <CopyCommand
            command={activeSample.command}
            label={`Copy ${activeSample.label} command`}
          />
        </div>

        <div
          id="cli-tabpanel"
          role="tabpanel"
          aria-labelledby={`cli-tab-${activeSample.id}`}
          className="col-7 terminal-workbench"
        >
          <div className="terminal-topbar">
            <div className="row-inline">
              <span className="mono-meta text-terminal">
                {activeSample.label}
              </span>
              <span className="badge badge-live">{activeSample.badge}</span>
            </div>
            <button
              type="button"
              className="telemetry-toggle"
              onClick={() => setReplayCount((count) => count + 1)}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>

          <pre className="terminal-body">
            {activeSample.lines.map((line, index) => (
              <m.div
                key={`${activeSample.id}-${replayCount}-${index}`}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.14, delay: index * 0.025 }}
                style={{ color: getLineColor(line) }}
              >
                {line || " "}
              </m.div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
