import { HOOK_STAGES, PLATFORM_PILLARS } from "../data/hooks";

export default function GateStorySection() {
  return (
    <section
      id="guards"
      className="band-white band-pad"
      aria-label="How It Works"
    >
      <div className="studio-container">
        <div className="section-header-block">
          <h2 className="heading-studio">
            Rules guide the session.{" "}
            <span className="ink-soft">Hooks enforce the floor.</span>
          </h2>
          <p className="lead-studio">
            Prompt instructions fade over long threads. Runtime hooks verify
            shell commands before execution, audit written code, and hold
            completion until tests pass.
          </p>
        </div>

        <ol
          className="checkpoint-list"
          style={{ marginTop: "clamp(36px, 4.5vw, 56px)" }}
        >
          {HOOK_STAGES.map((stage) => (
            <li key={stage.id} className="checkpoint-row">
              <div className="stack-sm" style={{ gap: "4px" }}>
                <span className="mono-studio ink-accent">{stage.index}</span>
                <span className="mono-studio ink-soft">{stage.stageLabel}</span>
              </div>

              <div className="stack-sm">
                <h3 className="heading-sub">{stage.title}</h3>
                <p className="body-studio">{stage.summary}</p>
              </div>

              <div className="stack-sm">
                <div className="checkpoint-well">
                  <pre>
                    <code>{stage.payload}</code>
                  </pre>
                </div>
                <div className="mono-studio ink-soft">{stage.hosts}</div>
              </div>
            </li>
          ))}
        </ol>

        <div className="section-subblock stack-md">
          <h3 className="heading-sub">Built to stay out of your way.</h3>
          <div className="pillar-strip">
            {PLATFORM_PILLARS.map((pillar) => (
              <div key={pillar.index} className="pillar-cell">
                <span className="mono-studio ink-accent">{pillar.index}</span>
                <h4 className="heading-item">{pillar.title}</h4>
                <p className="body-studio">{pillar.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
