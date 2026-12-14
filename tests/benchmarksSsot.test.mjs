import assert from "node:assert/strict";
import test from "node:test";
import { BENCHMARK_TABS, HERO_HIGHLIGHTS } from "../src/data/benchmarks.ts";
import { TOTAL_HOST_COUNT } from "../src/data/hosts.ts";

test("hero highlights stay aligned with host catalog SSOT", () => {
  assert.equal(HERO_HIGHLIGHTS.length, 4);
  const hostHighlight = HERO_HIGHLIGHTS.find((item) =>
    item.label.toLowerCase().includes("editors"),
  );
  assert.ok(hostHighlight, "Expected editors highlight in HERO_HIGHLIGHTS");
  assert.equal(hostHighlight.value, `${TOTAL_HOST_COUNT}`);
});

test("benchmark tabs maintain column/cell parity and verified Wave 4 metrics", () => {
  assert.equal(BENCHMARK_TABS.length, 3);

  for (const tab of BENCHMARK_TABS) {
    assert.equal(tab.summaryStats.length, 4, `Expected 4 summary stats in ${tab.id}`);
    assert.ok(tab.rows.length > 0, `Expected non-empty rows in ${tab.id}`);
    assert.ok(tab.methodologyNote.length > 20, `Expected methodology note in ${tab.id}`);

    for (const row of tab.rows) {
      // task + context occupy the first 2 columns; cells fill the remaining columns
      assert.equal(
        row.cells.length + 2,
        tab.columns.length,
        `Column count mismatch in ${tab.id} -> ${row.task}`,
      );
    }
  }

  const contextTab = BENCHMARK_TABS.find((t) => t.id === "context-protection");
  assert.ok(contextTab);
  assert.ok(
    contextTab.summaryStats.some((s) => s.value === "-38.8%"),
    "Expected verified -38.8% OpenCode noisy-log cost drop",
  );
  assert.ok(
    contextTab.summaryStats.some((s) => s.value === "40 / 40"),
    "Expected verified 40 / 40 pass & security rate",
  );

  const codingTab = BENCHMARK_TABS.find((t) => t.id === "core-coding");
  assert.ok(codingTab);
  assert.ok(
    codingTab.summaryStats.some((s) => s.value === "-45.1%"),
    "Expected verified -45.1% CRUD refactor prompt token drop",
  );
});
