import assert from "node:assert/strict";
import test from "node:test";
import {
  extractValidatedVersion,
  toShortVersion,
} from "../src/utils/releaseHelpers.ts";

test("extractValidatedVersion parses valid semver payloads with whitespace", () => {
  assert.equal(extractValidatedVersion({ version: " 6.28.2 " }), "6.28.2");
  assert.equal(
    extractValidatedVersion({ version: "7.0.1-rc.1" }),
    "7.0.1-rc.1",
  );
});

test("extractValidatedVersion rejects malformed or non-object payloads", () => {
  assert.equal(extractValidatedVersion(null), null);
  assert.equal(extractValidatedVersion("6.28.2"), null);
  assert.equal(extractValidatedVersion({}), null);
  assert.equal(extractValidatedVersion({ version: 6282 }), null);
  assert.equal(extractValidatedVersion({ version: "v6.28.2" }), null);
  assert.equal(extractValidatedVersion({ version: "invalid" }), null);
});

test("toShortVersion extracts major.minor and falls back cleanly", () => {
  assert.equal(toShortVersion("v6.33.0"), "v6.33");
  assert.equal(toShortVersion("6.34.0"), "v6.34");
  assert.equal(toShortVersion("malformed"), "v6.33");
  assert.equal(toShortVersion("malformed", "v6.30"), "v6.30");
});
