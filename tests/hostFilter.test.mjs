import assert from "node:assert/strict";
import test from "node:test";
import { filterHosts } from "../src/utils/hostFilter.ts";

const SAMPLE_HOSTS = [
  {
    name: "Google Antigravity",
    tier: 1,
    delivery: "Native Plugin",
    notes: "Full 5-stage lifecycle hooks",
  },
  {
    name: "OpenCode",
    tier: 2,
    delivery: "JS Plugin",
    notes: "V2 setup(ctx) plugin",
  },
  {
    name: "Cursor",
    tier: 1,
    delivery: "Adapter",
    notes: "Cursor Agent Hooks v1",
  },
  {
    name: "Aider",
    tier: 4,
    delivery: "Adapter",
    notes: "Emits CONVENTIONS.md",
  },
];

test("filterHosts filters by capability tier and preserves order", () => {
  const tier1 = filterHosts(SAMPLE_HOSTS, 1, "");
  assert.deepEqual(
    tier1.map((h) => h.name),
    ["Google Antigravity", "Cursor"],
  );
  assert.equal(filterHosts(SAMPLE_HOSTS, "all", "").length, 4);
});

test("filterHosts matches query across name, delivery, and notes case-insensitively", () => {
  assert.deepEqual(
    filterHosts(SAMPLE_HOSTS, "all", "  conventions ").map((h) => h.name),
    ["Aider"],
  );
  assert.deepEqual(
    filterHosts(SAMPLE_HOSTS, 1, "adapter").map((h) => h.name),
    ["Cursor"],
  );
  assert.deepEqual(filterHosts(SAMPLE_HOSTS, 3, "anything"), []);
});
