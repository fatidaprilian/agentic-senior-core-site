import CopyCommand from "./CopyCommand";
import { INSTALL_COMMAND } from "../constants/release";

const steps = [
  {
    number: "01",
    title: "Install or update globally",
    body: "Install the global npm package so asc, agentic-senior-core, and ascx are available in PATH.",
    command: INSTALL_COMMAND,
  },
  {
    number: "02",
    title: "Configure global hosts",
    body: "Install rules, skills, and hooks across detected hosts with zero project files. Add --with-git-hook to enable the global Git pre-commit gate.",
    command: "asc global --all",
  },
  {
    number: "03",
    title: "Optional per-project adapter",
    body: "For editors without global rules or per-repo scoping, generate local instruction adapters and a repo pre-commit hook.",
    command: "asc adapter --all",
  },
  {
    number: "04",
    title: "Verify hosts and profile",
    body: "Check detected AI hosts and install hints, or inspect zero-footprint repo context with asc profile.",
    command: "asc status",
  },
];

export default function Installation({
  shortVersion,
}: {
  shortVersion: string;
}) {
  return (
    <section id="install" className="section" aria-label="Quick Start">
      <div className="container">
        <div className="grid-12" style={{ alignItems: "start" }}>
          <div className="col-5">
            <h2 className="heading-lg" style={{ marginBottom: 14 }}>
              Install once, route by host.
            </h2>
            <p className="text-lead">
              Plugin hosts load rules and hooks with zero project files. IDE
              editors use global user rules or one adapter file per repo, with
              opt-in Git pre-commit enforcement.
            </p>
            <div
              className="neo-card"
              style={{ marginTop: 28, padding: 18, display: "inline-block" }}
            >
              <div
                className="heading-md"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {shortVersion}
              </div>
              <div className="label-mono" style={{ marginTop: 8 }}>
                9 plugin hosts · 14 adapters
              </div>
            </div>
          </div>

          <ol className="col-7 install-stepper">
            {steps.map((step) => (
              <li key={step.number} className="install-step">
                <div className="install-step-inner">
                  <span className="badge badge-live">{step.number}</span>
                  <div className="install-step-content">
                    <h3 className="heading-md">{step.title}</h3>
                    <p className="text-body" style={{ marginTop: 8 }}>
                      {step.body}
                    </p>
                    <CopyCommand
                      command={step.command}
                      className="install-step-command"
                    />
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
