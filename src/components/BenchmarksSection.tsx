import { useRef } from "react";
import { m, useInView } from "motion/react";
import { ExternalLink } from "lucide-react";
import { GITHUB_REPO_URL } from "../constants/release";
import {
  BENCHMARK_BARS,
  BENCHMARK_TABLE,
  LEARNING_BUCKETS,
} from "../data/benchmarks";

export default function BenchmarksSection() {
  const barsRef = useRef<HTMLDivElement | null>(null);
  const barsInView = useInView(barsRef, { once: true, margin: "-60px" });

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
              Measured impact &amp;{" "}
              <em className="serif-italic">3-bucket evidence.</em>
            </h2>
            <p className="text-lead">
              Paired benchmark runs on complex tasks and isolated Wave 3{" "}
              <code className="inline-code">agy</code> pressure pilots alongside
              v6.28 out-of-repo rule precision telemetry.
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

        <div className="grid-12 grid-align-start">
          <div ref={barsRef} className="col-5 benchmark-bars">
            {BENCHMARK_BARS.map((item, idx) => (
              <div key={item.id} className="panel benchmark-bar-card">
                <div className="row-between">
                  <div>
                    <div className="heading-sm">{item.metric}</div>
                    <div className="mono-meta">{item.task}</div>
                  </div>
                  <span className="badge badge-live">{item.delta}</span>
                </div>

                <div className="benchmark-bar-row">
                  <span className="mono-meta">With ASC</span>
                  <div className="benchmark-track">
                    <m.div
                      className="benchmark-fill benchmark-fill-asc"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: barsInView ? item.ascPercent / 100 : 0 }}
                      transition={{
                        duration: 0.65,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                  <span className="mono-meta text-ink">{item.ascLabel}</span>
                </div>

                <div className="benchmark-bar-row">
                  <span className="mono-meta">Baseline</span>
                  <div className="benchmark-track">
                    <m.div
                      className="benchmark-fill benchmark-fill-base"
                      initial={{ scaleX: 0 }}
                      animate={{
                        scaleX: barsInView ? item.baselinePercent / 100 : 0,
                      }}
                      transition={{
                        duration: 0.65,
                        delay: 0.1 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    />
                  </div>
                  <span className="mono-meta">{item.baselineLabel}</span>
                </div>

                <div className="mono-meta mt-sm">{item.note}</div>
              </div>
            ))}
          </div>

          <div className="col-7">
            <div className="matrix-table-wrap overflow-x-auto">
              <table className="matrix-table">
                <thead>
                  <tr>
                    <th scope="col">Task / Scenario</th>
                    <th scope="col">Model (Sample)</th>
                    <th scope="col">Baseline</th>
                    <th scope="col">With ASC</th>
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
                      <td className="mono-meta">{row.baseline}</td>
                      <td className="mono-meta text-ink">{row.withAsc}</td>
                      <td className="matrix-num-col text-live font-semibold">
                        {row.delta}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mono-meta mt-sm">
              Caveat: indicative small-sample measurements (claude-opus-4-6
              n=1–2; Wave 3 agy gemini-3.8-flash-medium n=1 directional with
              canary isolation). See benchmarks/RESULTS.md for limitations.
            </p>
          </div>
        </div>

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
