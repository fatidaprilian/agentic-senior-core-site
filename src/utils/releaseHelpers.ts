import { FALLBACK_SHORT_VERSION } from "../constants/release.ts";

const SEMVER_PREFIX_RE = /^(\d+)\.(\d+)\.\d+/;

export function extractValidatedVersion(payload: unknown): string | null {
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("version" in payload)
  ) {
    return null;
  }
  const candidate = (payload as { version?: unknown }).version;
  if (typeof candidate !== "string") return null;
  const trimmed = candidate.trim();
  return SEMVER_PREFIX_RE.test(trimmed) ? trimmed : null;
}

export function toShortVersion(
  version: string,
  fallbackShortVersion = FALLBACK_SHORT_VERSION,
): string {
  const match = version.replace(/^v/, "").match(SEMVER_PREFIX_RE);
  if (!match) return fallbackShortVersion;
  return `v${match[1]}.${match[2]}`;
}
