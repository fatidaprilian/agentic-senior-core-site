import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import CopyCommand from "./CopyCommand";
import TerminalDemo from "./TerminalDemo";
import UnderlineTabs from "./UnderlineTabs";
import { INSTALL_PRESETS, type InstallPreset } from "../data/hosts";

const PRESET_TABS = INSTALL_PRESETS.map((preset) => ({
  id: preset.id,
  label: preset.label,
}));

export default function Installation({
  shortVersion,
}: {
  shortVersion: string;
}) {
  const [presetId, setPresetId] = useState<InstallPreset["id"]>("all");
  const activePreset =
    INSTALL_PRESETS.find((item) => item.id === presetId) ?? INSTALL_PRESETS[0];

  return (
    <section id="install" className="section" aria-label="Quick Start and CLI">
      <div className="container">
        <div className="grid-12 grid-align-start">
          <div className="col-5">
            <h2 className="heading-lg">
              Install once, <em className="serif-italic">route by host.</em>
            </h2>
            <p className="text-lead">{activePreset.summary}</p>

            <div className="mt-md">
              <UnderlineTabs
                tabs={PRESET_TABS}
                activeId={activePreset.id}
                onSelect={setPresetId}
                ariaLabel="Choose target host setup"
                layoutId="install-host"
                idPrefix="install-tab"
                panelId="install-stepper-panel"
              />
            </div>

            <div className="panel p-panel mt-md">
              <div className="row-between">
                <span className="heading-sm">Zero-Footprint Store</span>
                <span className="badge badge-live">{shortVersion}</span>
              </div>
              <p className="text-body mt-xs">
                Per-project profiles, codebase caches, and evidence logs live
                outside team repositories under{" "}
                <code className="inline-code">
                  ~/.config/agentic-senior-core/projects/&lt;hash&gt;/
                </code>
                .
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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                {activePreset.steps.map((step) => (
                  <li key={step.number} className="install-step">
                    <div className="install-step-inner">
                      <span className="badge badge-live">{step.number}</span>
                      <div className="install-step-content">
                        <h3 className="heading-sm">{step.title}</h3>
                        <p className="text-body">{step.body}</p>
                        <CopyCommand command={step.command} />
                      </div>
                    </div>
                  </li>
                ))}
              </m.ol>
            </AnimatePresence>
          </div>
        </div>

        <TerminalDemo />
      </div>
    </section>
  );
}
