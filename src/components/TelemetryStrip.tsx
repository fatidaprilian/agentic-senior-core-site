import { TELEMETRY_STATS } from "../data/hooks";

export default function TelemetryStrip() {
  return (
    <div className="hero-stat-strip" aria-label="Core architecture metrics">
      <dl className="stat-strip">
        {TELEMETRY_STATS.map((stat) => (
          <div key={stat.id} className="stat-cell">
            <dt className="stat-label">{stat.label}</dt>
            <dd className="stat-value-row">
              <span className="stat-value">
                {stat.numericValue}
                {stat.suffix}
              </span>
              <span className="stat-unit">{stat.unit}</span>
            </dd>
            <dd className="stat-detail">{stat.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
