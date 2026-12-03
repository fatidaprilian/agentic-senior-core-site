import { useState } from "react";
import CopyCommand from "./CopyCommand";
import UnderlineTabs from "./UnderlineTabs";
import { CLI_SAMPLES, type CliTabId } from "../data/skills";

const CLI_TABS = CLI_SAMPLES.map((sample) => ({
  id: sample.id,
  label: sample.label,
}));

function getLineClassName(line: string): string | undefined {
  if (
    line.startsWith("  [x]") ||
    line.startsWith("  [PASS]") ||
    line.startsWith("[ascx:")
  ) {
    return "terminal-line-live";
  }
  if (line.startsWith("  [WARN]")) {
    return "terminal-line-amber";
  }
  if (line.startsWith("  [SHADOW]")) {
    return "terminal-line-violet";
  }
  if (line.startsWith("$ ")) {
    return "terminal-line-cmd";
  }
  return undefined;
}

export default function TerminalDemo() {
  const [activeTab, setActiveTab] = useState<CliTabId>("status");

  const activeSample =
    CLI_SAMPLES.find((sample) => sample.id === activeTab) ?? CLI_SAMPLES[0];

  return (
    <div id="demo" className="cli-subblock" aria-label="CLI Verification">
      <div className="grid-12 grid-align-start">
        <div className="col-5">
          <h3 className="heading-md">
            Setup checks, insights, and quieter logs.
          </h3>
          <p className="text-body mt-sm">{activeSample.description}</p>

          <div className="mt-md mb-md">
            <UnderlineTabs
              tabs={CLI_TABS}
              activeId={activeSample.id}
              onSelect={setActiveTab}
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
          </div>

          <pre className="terminal-body">
            {activeSample.lines.map((line, index) => (
              <div
                key={`${activeSample.id}-${index}`}
                className={getLineClassName(line)}
              >
                {line || " "}
              </div>
            ))}
          </pre>
        </div>
      </div>
    </div>
  );
}
