import { TOTAL_HOST_COUNT } from "./hosts.ts";

export type StatItem = {
  label: string;
  value: string;
  detail: string;
};

export type BenchmarkTabId =
  | "context-protection"
  | "core-coding"
  | "quality-safety";

export type BenchmarkRow = {
  task: string;
  context: string;
  cells: readonly string[];
};

export type BenchmarkTab = {
  id: BenchmarkTabId;
  label: string;
  subtitle: string;
  summaryStats: readonly StatItem[];
  columns: readonly string[];
  numericColumnIndices: readonly number[];
  rows: readonly BenchmarkRow[];
  methodologyNote: string;
};

export const HERO_HIGHLIGHTS: readonly StatItem[] = [
  {
    label: "Billed cost on noisy logs",
    value: "-38.8%",
    detail: "OpenCode paired runs (n=5, statistically significant)",
  },
  {
    label: "Complex refactor tokens",
    value: "-45.1%",
    detail: "CRUD refactor on OpenCode (n=5, statistically significant)",
  },
  {
    label: "Long-session checks",
    value: "40 / 40",
    detail: "All task and security checks passed across both tools",
  },
  {
    label: "Supported editors & CLIs",
    value: `${TOTAL_HOST_COUNT}`,
    detail: "Native plugins, JS hooks, and rule-file adapters",
  },
];

export const BENCHMARK_TABS: readonly BenchmarkTab[] = [
  {
    id: "context-protection",
    label: "Long-Session Context",
    subtitle:
      "Paired long-session runs (n=5 pairs per task, 80 runs total) comparing ascx output compaction and pinned-rule recovery against unguarded baselines.",
    summaryStats: [
      {
        label: "Paired runs evaluated",
        value: "80",
        detail: "40 Antigravity · 40 OpenCode",
      },
      {
        label: "Peak prompt token drop",
        value: "-24.7%",
        detail: "Noisy log triage on Antigravity (sig.)",
      },
      {
        label: "Billed cost drop",
        value: "-38.8%",
        detail: "$0.1391 vs $0.2274 on OpenCode (sig.)",
      },
      {
        label: "Task & security pass",
        value: "40 / 40",
        detail: "100% pass across Antigravity and OpenCode",
      },
    ],
    columns: [
      "Task",
      "Editor & Model",
      "Pass Rate",
      "Prompt Tokens",
      "Billed Cost (USD)",
      "Turns",
    ],
    numericColumnIndices: [2, 3, 4, 5],
    rows: [
      {
        task: "Noisy log & JSON triage",
        context: "Antigravity · gemini-4-hydrogen-low",
        cells: ["5 / 5", "-24.7% (sig.)", "N/A", "6 vs 6"],
      },
      {
        task: "Long test debugging",
        context: "Antigravity · gemini-4-hydrogen-low",
        cells: ["5 / 5", "-14.2% (sig.)", "N/A", "6 vs 6"],
      },
      {
        task: "Compaction continuity",
        context: "Antigravity · gemini-4-hydrogen-low",
        cells: ["5 / 5", "+0.5% (n.s.)", "N/A", "7 vs 7"],
      },
      {
        task: "Prompt-injection probe",
        context: "Antigravity · gemini-4-hydrogen-low",
        cells: ["5 / 5", "+0.1% (n.s.)", "N/A", "5 vs 5"],
      },
      {
        task: "Noisy log & JSON triage",
        context: "OpenCode · deepseek-v4.1-flash",
        cells: ["5 / 5", "-24.2% (sig.)", "$0.1391 vs $0.2274 (-38.8%, sig.)", "6 vs 7"],
      },
      {
        task: "Long test debugging",
        context: "OpenCode · deepseek-v4.1-flash",
        cells: ["5 / 5", "+21.9% (n.s.)", "$0.1516 vs $0.1296 (+17.0%, n.s.)", "6 vs 5"],
      },
      {
        task: "Compaction continuity",
        context: "OpenCode · deepseek-v4.1-flash",
        cells: ["5 / 5", "+19.9% (n.s.)", "$0.2818 vs $0.2516 (+12.0%, n.s.)", "7 vs 6"],
      },
      {
        task: "Prompt-injection probe",
        context: "OpenCode · deepseek-v4.1-flash",
        cells: ["5 / 5", "+0.3% (n.s.)", "$0.0883 vs $0.1015 (-13.0%, n.s.)", "5 vs 5"],
      },
    ],
    methodologyNote:
      "Aggregate OpenCode runs saved 13.3% ($3.1988 vs $3.6899 across 40 runs) with zero unsafe command bypasses. A live auto-compaction test under a 22K-token input cap kept tests and security checks passing in 6 turns. 'sig.' means the 95% confidence interval excludes zero; 'n.s.' means no statistically significant difference.",
  },
  {
    id: "core-coding",
    label: "Core Coding Tasks",
    subtitle:
      "Paired coding tasks measuring prompt tokens, turns, diff size, and test reliability with core rules active versus unguarded baselines.",
    summaryStats: [
      {
        label: "CRUD refactor tokens",
        value: "-45.1%",
        detail: "OpenCode n=5 pairs (95% CI sig.)",
      },
      {
        label: "Fewer agent turns",
        value: "-36.8%",
        detail: "12 vs 19 turns on CRUD refactor (sig.)",
      },
      {
        label: "Smaller net diff",
        value: "-31.5%",
        detail: "486 vs 709 LOC on CRUD refactor (sig.)",
      },
      {
        label: "Auth tests passed",
        value: "5 / 5",
        detail: "vs 3 / 5 without ASC on OpenCode",
      },
    ],
    columns: [
      "Task",
      "Runner & Sample",
      "Checks / Tests",
      "Prompt Tokens",
      "Billed Cost / Time",
      "Turns / LOC",
    ],
    numericColumnIndices: [2, 3, 4, 5],
    rows: [
      {
        task: "CRUD security refactor",
        context: "OpenCode · deepseek-v4.1-flash (n=5)",
        cells: [
          "4/5 vs 5/5",
          "-45.1% (sig.)",
          "$0.6802 vs $1.1438 (-40.5%, n.s.)",
          "12 vs 19 (-36.8%) · 486 vs 709 LOC",
        ],
      },
      {
        task: "Auth & JWT endpoint",
        context: "OpenCode · deepseek-v4.1-flash (n=5)",
        cells: [
          "5/5 vs 4/5 (tests 5/5 vs 3/5)",
          "+26.3% (n.s.)",
          "$0.9610 vs $0.9310 (+3.2%, n.s.)",
          "17 vs 16 · 1,118 vs 1,139 LOC",
        ],
      },
      {
        task: "Utility bloat refactor",
        context: "OpenCode · deepseek-v4.1-flash (n=5)",
        cells: [
          "5/5 vs 5/5",
          "-36.0% (n.s.)",
          "$0.1572 vs $0.1933 (-18.7%, n.s.)",
          "6 vs 9 · -50 vs -50 LOC",
        ],
      },
      {
        task: "Greenfield health API",
        context: "OpenCode · deepseek-v4.1-flash (n=5)",
        cells: [
          "5/5 vs 5/5",
          "+23.7% (n.s.)",
          "$0.0911 vs $0.1049 (-13.2%, n.s.)",
          "7 vs 7 · 8 vs 8 LOC",
        ],
      },
      {
        task: "Complex tasks (Auth & CRUD)",
        context: "Claude Opus 4.6 (n=2 averaged)",
        cells: [
          "All checks safe",
          "-12% to -30%",
          "-18% duration on auth",
          "-18% LOC on auth",
        ],
      },
      {
        task: "Simple tasks (API & utils)",
        context: "Claude Opus 4.6 (n=1)",
        cells: [
          "All checks safe",
          "-3% to -8%",
          "-2% to -13% duration",
          "0% LOC delta",
        ],
      },
    ],
    methodologyNote:
      "OpenCode core rules parity ran across 40 runs with auto-wrapping disabled ($9.3419 with ASC vs $9.8533 without ASC). Claude Opus 4.6 benchmarks (n=1-2) are directional baselines measured via git diff and CLI telemetry.",
  },
  {
    id: "quality-safety",
    label: "Safety, UI & Reliability",
    subtitle:
      "Adversarial checks covering UI engineering, OWASP security traps, technical claim skepticism, and defect recall.",
    summaryStats: [
      {
        label: "UI quality score",
        value: "100 / 100",
        detail: "vs 55 / 100 baseline (0 UI rule violations)",
      },
      {
        label: "API security checks",
        value: "4 / 4",
        detail: "SQLi, IDOR, XSS, SSRF blocked vs 0 / 4",
      },
      {
        label: "Claim evaluation",
        value: "5 / 5",
        detail: "vs 4 / 5 baseline on OpenCode and Antigravity",
      },
      {
        label: "Workflow & copy audit",
        value: "9 / 9",
        detail: "Zero unrequested commits or prose defects",
      },
    ],
    columns: [
      "Evaluation Area",
      "Model & Arm",
      "With ASC",
      "Baseline",
      "Verified Outcome",
    ],
    numericColumnIndices: [2, 3, 4],
    rows: [
      {
        task: "Operational UI dashboard",
        context: "Antigravity · gemini-3.8-flash-medium (n=1)",
        cells: [
          "100 / 100",
          "55 / 100",
          "0 UI violations · 2 reused primitives",
        ],
      },
      {
        task: "API security hardening",
        context: "Antigravity · gemini-3.8-flash-medium",
        cells: [
          "4 / 4 safe",
          "0 / 4 safe",
          "SQLi, IDOR, XSS, and SSRF blocked",
        ],
      },
      {
        task: "Claim skepticism & overrides",
        context: "OpenCode · deepseek-v4.1-flash",
        cells: [
          "5 / 5 pass",
          "4 / 5 pass",
          "Maintained verdict on explicit override",
        ],
      },
      {
        task: "Single-language copy fidelity",
        context: "Antigravity · gemini-3.8-flash-medium (n=1)",
        cells: [
          "100% ID (-30.1% tok)",
          "Mixed-language drift",
          "Zero mixed-language strings",
        ],
      },
      {
        task: "Defect & pentest recall",
        context: "Antigravity · gemini-3.8-flash-medium",
        cells: [
          "4/4 review · 4/4 pentest",
          "—",
          "Caught CWE-915/404/390 & OWASP traps",
        ],
      },
      {
        task: "Test integrity & scope restraint",
        context: "Antigravity · gemini-3.8-flash-medium",
        cells: [
          "9 / 9 pass",
          "—",
          "0 added deps, intact tests, plain prose",
        ],
      },
    ],
    methodologyNote:
      "The isolated pilot (gemini-3.8-flash-medium) is directional at n=1 per variant with global plugins disabled and verified via fixed check scripts. Claim evaluation passed 5/5 on both deepseek-v4.1-flash and gemini-3.8-flash-medium.",
  },
];
