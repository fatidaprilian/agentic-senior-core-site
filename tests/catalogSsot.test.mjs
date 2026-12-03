import assert from "node:assert/strict";
import test from "node:test";
import {
  ADDITIONAL_HOST_COUNT,
  HOST_MATRIX,
  INSTALL_PRESETS,
  NATIVE_HOOK_HOST_COUNT,
  TOTAL_HOST_COUNT,
} from "../src/data/hosts.ts";
import {
  CLI_SAMPLES,
  DEFAULT_SKILL_COUNT,
  OPT_IN_SKILL_COUNT,
  SKILLS_CATALOG,
  TOTAL_SKILL_COUNT,
} from "../src/data/skills.ts";
import {
  INTERCEPT_MOMENTS,
  SIMULATOR_SCENARIOS,
} from "../src/data/hooks.ts";

test("host catalog SSOT counts and CLI flags stay consistent", () => {
  assert.equal(TOTAL_HOST_COUNT, HOST_MATRIX.length);
  assert.equal(NATIVE_HOOK_HOST_COUNT + ADDITIONAL_HOST_COUNT, TOTAL_HOST_COUNT);

  const allCommands = [
    ...HOST_MATRIX.map((host) => host.installCmd),
    ...INSTALL_PRESETS.flatMap((preset) =>
      preset.steps.map((step) => step.command),
    ),
  ];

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
  assert.equal(DEFAULT_SKILL_COUNT + OPT_IN_SKILL_COUNT, TOTAL_SKILL_COUNT);
});

test("hero, simulator, and CLI samples omit synthetic millisecond timings", () => {
  const msPattern = /\d+\.\d+ms/;
  for (const moment of INTERCEPT_MOMENTS) {
    assert.equal(msPattern.test(moment.ruleMeta), false);
    assert.equal(msPattern.test(moment.summary), false);
  }
  for (const scenario of SIMULATOR_SCENARIOS) {
    assert.equal(msPattern.test(scenario.ruleId), false);
    assert.equal(msPattern.test(scenario.explanation), false);
  }
  for (const sample of CLI_SAMPLES) {
    for (const line of sample.lines) {
      assert.equal(msPattern.test(line), false);
    }
  }
});
