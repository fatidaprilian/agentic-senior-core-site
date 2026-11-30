import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { TELEMETRY_STATS, type TelemetryStat } from "../data/hooks";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function AnimatedStatValue({ stat }: { stat: TelemetryStat }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(() =>
    stat.numericValue === 0 || prefersReducedMotion() ? stat.numericValue : 0,
  );

  useEffect(() => {
    if (!isInView || stat.numericValue === 0 || prefersReducedMotion()) {
      return;
    }

    const durationMs = 650;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * stat.numericValue));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [isInView, stat.numericValue]);

  return (
    <span ref={ref} className="stat-value">
      {displayValue}
      {stat.suffix}
    </span>
  );
}

export default function TelemetryStrip() {
  return (
    <div className="hero-stat-strip" aria-label="Core architecture metrics">
      <dl className="stat-strip">
        {TELEMETRY_STATS.map((stat) => (
          <div key={stat.id} className="stat-cell">
            <div className="stat-value-row">
              <dd>
                <AnimatedStatValue stat={stat} />
              </dd>
              <span className="stat-unit">{stat.unit}</span>
            </div>
            <dt className="stat-label">{stat.label}</dt>
            <dd className="stat-detail">{stat.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
