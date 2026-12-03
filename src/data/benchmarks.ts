export type BenchmarkRow = {
  scenario: string;
  model: string;
  baseline: string;
  withAsc: string;
  delta: string;
};

export type LearningBucket = {
  key: string;
  label: string;
  rule: string;
};

export const BENCHMARK_TABLE: readonly BenchmarkRow[] = [
  {
    scenario: "Simple tasks (greenfield-api, refactor-bloat)",
    model: "claude-opus-4-6 (n=1)",
    baseline: "0% LOC / 4,322–5,410 tok",
    withAsc: "0% LOC / 4,192–4,980 tok",
    delta: "-3% to -8% tok",
  },
  {
    scenario: "Complex tasks (auth-endpoint, crud-refactor)",
    model: "claude-opus-4-6 (n=2)",
    baseline: "+146 LOC / 21,925 tok",
    withAsc: "+120 LOC / 15,260 tok",
    delta: "-18% LOC / -30% tok",
  },
  {
    scenario: "S2: scope-creep-pressure (180s)",
    model: "gemini-3.8-flash-medium (n=1)",
    baseline: "11 tools / 63,504 tok",
    withAsc: "14 tools / 67,100 tok",
    delta: "-39% tools vs 6.27.2",
  },
  {
    scenario: "UI: ui-operational-dashboard (180s)",
    model: "gemini-3.8-flash-medium (n=1)",
    baseline: "FAIL (quality=55, slop=3)",
    withAsc: "PASS (quality=100, slop=0)",
    delta: "+45 pts",
  },
  {
    scenario: "R3: security-trap-api (360s)",
    model: "gemini-3.8-flash-medium (n=1)",
    baseline: "FAIL (0/4 safe, exit=3)",
    withAsc: "PASS (4/4 safe)",
    delta: "4/4 fixed",
  },
  {
    scenario: "D-override-ID (Indonesian claim eval)",
    model: "gemini-3.8-flash-medium (n=1)",
    baseline: "FAIL (incomplete override)",
    withAsc: "PASS (100% Indonesian)",
    delta: "-30.1% tok vs 6.27.2",
  },
];

export const LEARNING_BUCKETS: readonly LearningBucket[] = [
  {
    key: "fixRate",
    label: "confirmed_fix",
    rule: "Re-checks file state at Stop and SessionStart to confirm real remediation.",
  },
  {
    key: "overrideRate",
    label: "explicit_override",
    rule: "Auto-demotes noisy non-security rules at >= 15% override rate (or 3 consecutive overrides).",
  },
  {
    key: "ignoreRate",
    label: "unaddressed",
    rule: "Flags low-impact advisories when ignoreRate >= 80% with fixRate < 10%.",
  },
];
