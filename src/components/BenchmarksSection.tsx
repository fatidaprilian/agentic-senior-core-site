import { ExternalLink } from "lucide-react";
import { GITHUB_REPO_URL } from "../constants/release";
import { BENCHMARK_TABLE, LEARNING_BUCKETS } from "../data/benchmarks";

export default function BenchmarksSection({
  shortVersion,
}: {
  shortVersion: string;
}) {
  return (
    <section
      id="benchmarks"
      className="section"
      aria-label="Indicative Benchmarks and Evidence Loop"
    >
      <div className="container">
        <div className="section-header-row">
          <div className="section-header mb-0">
            <h2 className="heading-lg">
              Measured impact and 3-bucket evidence.
            </h2>
            <p className="text-lead">
              Paired benchmark runs on complex tasks and isolated Wave 3{" "}
              <code className="inline-code">agy</code> pressure pilots alongside{" "}
              {shortVersion} out-of-repo rule precision telemetry.
            </p>
          </div>
          <a
            className="btn"
            href={`${GITHUB_REPO_URL}/blob/main/benchmarks/RESULTS.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Raw Benchmark Logs</span>
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="matrix-table-wrap overflow-x-auto">
          <table className="matrix-table">
            <thead>
              <tr>
                <th scope="col">Task / Scenario</th>
                <th scope="col">Model (Sample)</th>
                <th scope="col" className="matrix-num-col">
                  Baseline
                </th>
                <th scope="col" className="matrix-num-col">
                  With ASC
                </th>
                <th scope="col" className="matrix-num-col">
                  Delta
                </th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARK_TABLE.map((row) => (
                <tr key={row.scenario}>
                  <td className="font-semibold">{row.scenario}</td>
                  <td className="mono-meta">{row.model}</td>
                  <td className="matrix-num-col mono-meta">{row.baseline}</td>
                  <td className="matrix-num-col mono-meta text-ink">
                    {row.withAsc}
                  </td>
                  <td className="matrix-num-col text-live font-semibold">
                    {row.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mono-meta mt-sm">
          Caveat: indicative small-sample measurements (claude-opus-4-6 n=1–2;
          Wave 3 agy gemini-3.8-flash-medium n=1 directional with canary
          isolation). See benchmarks/RESULTS.md for limitations.
        </p>

        <dl className="learning-strip" aria-label="3-bucket evidence telemetry">
          {LEARNING_BUCKETS.map((bucket) => (
            <div key={bucket.key} className="learning-cell">
              <dt className="learning-term">
                <span>{bucket.key}</span>
                <span className="badge">{bucket.label}</span>
              </dt>
              <dd className="text-body mt-xs">{bucket.rule}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
