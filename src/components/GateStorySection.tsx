import { useRef, useState } from "react";
import {
  AnimatePresence,
  m,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { HOOK_STAGES } from "../data/hooks";
import { scrollToPosition } from "../hooks/useSmoothScroll";

const STATEMENT_WORDS =
  "Prompt rules fade over long sessions. Deterministic hooks intercept unsafe commands before spawn, inspect every diff, and hold completion until tests pass.".split(
    " ",
  );

function ScrubWord({
  word,
  index,
  total,
  progress,
  reducedMotion,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = index / total;
  const end = Math.min(1, start + 1 / Math.max(1, total * 0.45));
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const isAccent =
    word.startsWith("Deterministic") || word.startsWith("hooks");

  return (
    <m.span
      style={{
        display: "inline-block",
        marginRight: "0.26em",
        opacity: reducedMotion ? 1 : opacity,
        color: isAccent ? "var(--st-crimson-on-void)" : "inherit",
      }}
    >
      {word}
    </m.span>
  );
}

export default function GateStorySection() {
  const statementRef = useRef<HTMLDivElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion() ?? false;

  const { scrollYProgress: statementProgress } = useScroll({
    target: statementRef,
    offset: ["start 86%", "end 36%"],
  });

  const { scrollYProgress: runwayProgress } = useScroll({
    target: runwayRef,
    offset: ["start 20%", "end 85%"],
  });

  const railFill = useSpring(runwayProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(runwayProgress, "change", (latest) => {
    if (shouldReduceMotion) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const nextIdx = Math.min(
      HOOK_STAGES.length - 1,
      Math.floor(clamped * HOOK_STAGES.length),
    );
    setActiveStageIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const handleStageSelect = (idx: number) => {
    setActiveStageIdx(idx);
    if (shouldReduceMotion || !runwayRef.current || window.innerWidth < 1024) {
      return;
    }
    const rect = runwayRef.current.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(
      0,
      runwayRef.current.offsetHeight - window.innerHeight,
    );
    const ratio = HOOK_STAGES.length > 1 ? idx / (HOOK_STAGES.length - 1) : 0;
    scrollToPosition(runwayTop + scrollable * ratio * 0.86, 1.15);
  };

  const activeStage = HOOK_STAGES[activeStageIdx] ?? HOOK_STAGES[0];
  const stampClass =
    activeStage.tone === "danger"
      ? "flat-stamp flat-stamp-void-crimson"
      : "flat-stamp flat-stamp-void";

  return (
    <section
      id="guards"
      className="band-void band-pad"
      aria-label="Lifecycle Guards"
    >
      <div className="studio-container">
        <div ref={statementRef}>
          <p className="statement-scrub">
            {STATEMENT_WORDS.map((word, idx) => (
              <ScrubWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={STATEMENT_WORDS.length}
                progress={statementProgress}
                reducedMotion={shouldReduceMotion}
              />
            ))}
          </p>
        </div>

        <div
          ref={runwayRef}
          className={
            shouldReduceMotion ? "dial-runway dial-runway-static" : "dial-runway"
          }
        >
          <div className="dial-sticky-stage grid-12 grid-align-center">
            <div className="col-5 dial-rail-layout">
              <div className="dial-progress-rail" aria-hidden="true">
                <m.div
                  className="dial-progress-fill"
                  style={{
                    scaleY: shouldReduceMotion ? 1 : railFill,
                  }}
                />
              </div>

              <div
                className="dial-stage-list"
                role="tablist"
                aria-label="Hook lifecycle stages"
              >
                {HOOK_STAGES.map((stage, idx) => {
                  const isSelected = idx === activeStageIdx;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      id={`dial-tab-${stage.id}`}
                      aria-selected={isSelected}
                      aria-controls="dial-stage-panel"
                      className="dial-stage-btn"
                      onClick={() => handleStageSelect(idx)}
                    >
                      <span
                        className={
                          isSelected
                            ? "mono-studio ink-crimson-void"
                            : "mono-studio"
                        }
                      >
                        {stage.index}
                      </span>
                      <span className="heading-item">{stage.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="dial-stage-panel"
              role="tabpanel"
              aria-labelledby={`dial-tab-${activeStage.id}`}
              className="col-7 dial-plate"
            >
              <div className="row-between">
                <span className="mono-studio ink-crimson-void">
                  {activeStage.counter}
                </span>
                <span className={stampClass}>{activeStage.verdict}</span>
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={activeStage.id}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="stack-md"
                >
                  <div className="stack-sm">
                    <h2 className="heading-sub">{activeStage.title}</h2>
                    <p className="body-void">{activeStage.summary}</p>
                  </div>

                  <div className="dial-payload-well">
                    <pre>
                      <code>{activeStage.payload}</code>
                    </pre>
                  </div>

                  <div
                    className="row-between"
                    style={{
                      paddingTop: "14px",
                      borderTop: "1px solid var(--st-hairline-void)",
                    }}
                  >
                    <span
                      className="mono-studio"
                      style={{ color: "var(--st-ink-void-muted)" }}
                    >
                      HOST COVERAGE
                    </span>
                    <span className="mono-studio">{activeStage.hosts}</span>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
