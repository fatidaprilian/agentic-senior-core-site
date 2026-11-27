import { useEffect, useState } from "react";
import {
  FALLBACK_SHORT_VERSION,
  FALLBACK_VERSION,
  NPM_LATEST_URL,
} from "../constants/release";

export type NpmVersionStatus = "loading" | "live" | "fallback";

export type NpmVersionState = {
  version: string;
  shortVersion: string;
  status: NpmVersionStatus;
};

const SEMVER_PREFIX_RE = /^(\d+)\.(\d+)\.\d+/;
const FETCH_TIMEOUT_MS = 5000;

function extractValidatedVersion(payload: unknown): string | null {
  if (typeof payload !== "object" || payload === null || !("version" in payload)) {
    return null;
  }
  const candidate = (payload as { version?: unknown }).version;
  if (typeof candidate !== "string") return null;
  const trimmed = candidate.trim();
  return SEMVER_PREFIX_RE.test(trimmed) ? trimmed : null;
}

function toShortVersion(version: string): string {
  const match = version.replace(/^v/, "").match(SEMVER_PREFIX_RE);
  if (!match) return FALLBACK_SHORT_VERSION;
  return `v${match[1]}.${match[2]}`;
}

export function useNpmVersion(): NpmVersionState {
  const [version, setVersion] = useState(FALLBACK_VERSION);
  const [status, setStatus] = useState<NpmVersionStatus>("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

    fetch(NPM_LATEST_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("NPM registry unavailable");
        return res.json() as Promise<unknown>;
      })
      .then((payload) => {
        const parsed = extractValidatedVersion(payload);
        if (!parsed) throw new Error("Invalid package version");
        setVersion(`v${parsed}`);
        setStatus("live");
      })
      .catch(() => {
        setVersion(FALLBACK_VERSION);
        setStatus("fallback");
      })
      .finally(() => {
        window.clearTimeout(timeoutId);
      });

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  return {
    version,
    shortVersion: toShortVersion(version),
    status,
  };
}
