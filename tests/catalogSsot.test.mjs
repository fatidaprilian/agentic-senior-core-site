import assert from "node:assert/strict";
import test from "node:test";
import {
  ADAPTER_HOST_COUNT,
  ADDITIONAL_HOST_COUNT,
  HOST_MATRIX,
  INSTALL_PRESETS,
  JS_PLUGIN_HOST_COUNT,
  NATIVE_HOOK_HOST_COUNT,
  SKILLS_HOST_COUNT,
  TOTAL_HOST_COUNT,
  UNINSTALL_STEPS,
} from "../src/data/hosts.ts";
import {
  DEFAULT_SKILL_COUNT,
  OPT_IN_SKILL_COUNT,
  SKILLS_CATALOG,
  TOTAL_SKILL_COUNT,
} from "../src/data/skills.ts";
import { HOOK_STAGES, PLATFORM_PILLARS } from "../src/data/hooks.ts";

test("host catalog SSOT counts and CLI flags stay consistent", () => {
  assert.equal(TOTAL_HOST_COUNT, HOST_MATRIX.length);
  assert.equal(TOTAL_HOST_COUNT, 20);
  assert.equal(
    NATIVE_HOOK_HOST_COUNT +
      JS_PLUGIN_HOST_COUNT +
      SKILLS_HOST_COUNT +
      ADAPTER_HOST_COUNT,
    TOTAL_HOST_COUNT,
  );
  assert.equal(NATIVE_HOOK_HOST_COUNT + ADDITIONAL_HOST_COUNT, TOTAL_HOST_COUNT);

  const allCommands = [
    ...HOST_MATRIX.map((host) => host.installCmd),
    ...INSTALL_PRESETS.flatMap((preset) =>
      preset.steps.map((step) => step.command),
    ),
    ...UNINSTALL_STEPS.map((step) => step.command),
  ];

  assert.equal(UNINSTALL_STEPS.length, 3);
  for (const step of UNINSTALL_STEPS) {
    assert.ok(step.command.trim().length > 0);
    assert.equal(/\d+\.\d+ms/.test(`${step.title} ${step.body}`), false);
  }

  for (const cmd of allCommands) {
    assert.equal(
      /--kilo(\s|$)/.test(cmd),
      false,
      `Legacy --kilo flag found in command: ${cmd}`,
    );
    assert.equal(
      cmd.includes("--copilot-vscode"),
      false,
      `Legacy --copilot-vscode flag found in command: ${cmd}`,
    );
  }
});

test("skills catalog SSOT counts stay consistent", () => {
  assert.equal(TOTAL_SKILL_COUNT, SKILLS_CATALOG.length);
  assert.equal(TOTAL_SKILL_COUNT, 10);
  assert.equal(DEFAULT_SKILL_COUNT, 7);
  assert.equal(OPT_IN_SKILL_COUNT, 3);
  assert.equal(DEFAULT_SKILL_COUNT + OPT_IN_SKILL_COUNT, TOTAL_SKILL_COUNT);
  assert.deepEqual(
    SKILLS_CATALOG.filter((skill) => skill.optIn).map((skill) => skill.command),
    ["/asc-qa", "/asc-pentest", "/asc-seo"],
  );
  assert.deepEqual(
    [...new Set(SKILLS_CATALOG.map((skill) => skill.category))],
    ["Workflow (HOW)", "Domain (WHAT)", "Opt-In Audit", "Meta & Setup"],
  );
});

test("cross-host Stop verification parity stays synced between matrix and hook stages", () => {
  const expectedStopHosts = [
    "Google Antigravity",
    "Claude Code",
    "OpenAI Codex CLI",
    "Cursor",
  ];
  assert.deepEqual(
    HOST_MATRIX.filter((host) => host.stop).map((host) => host.name),
    expectedStopHosts,
  );

  const stopStage = HOOK_STAGES.find((stage) => stage.id === "stop");
  assert.ok(stopStage, "Expected stop stage in HOOK_STAGES");
  for (const label of ["Antigravity", "Claude Code", "Codex CLI", "Cursor"]) {
    assert.ok(
      stopStage.hosts.includes(label),
      `Expected "${label}" in stop stage hosts: ${stopStage.hosts}`,
    );
  }
});

test("hook stages and pillars omit synthetic timings and leaked system chrome", () => {
  const msPattern = /\d+\.\d+ms/;
  const leakedTokens = [
    "BEFORE SPAWN",
    "RUNTIME INTERCEPT",
    "SPECIMEN",
    "HOST COVERAGE",
    "ASC®",
  ];

  assert.equal(HOOK_STAGES.length, 4);
  assert.equal(PLATFORM_PILLARS.length, 3);

  for (const stage of HOOK_STAGES) {
    const combined = `${stage.stageLabel} ${stage.title} ${stage.summary} ${stage.payload} ${stage.hosts}`;
    assert.equal(msPattern.test(combined), false);
    for (const token of leakedTokens) {
      assert.equal(
        combined.includes(token),
        false,
        `Leaked system label "${token}" in stage ${stage.id}`,
      );
    }
  }

  for (const pillar of PLATFORM_PILLARS) {
    const combined = `${pillar.title} ${pillar.summary}`;
    assert.equal(msPattern.test(combined), false);
    for (const token of leakedTokens) {
      assert.equal(combined.includes(token), false);
    }
  }
});
