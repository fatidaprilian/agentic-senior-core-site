import { useEffect, useState } from "react";
import {
  FALLBACK_SHORT_VERSION,
  FALLBACK_VERSION,
  NPM_LATEST_URL,
} from "../constants/release";
import {
  extractValidatedVersion,
  toShortVersion,
} from "../utils/releaseHelpers";

export type NpmVersionState = {
  version: string;
  shortVersion: string;
};

const FETCH_TIMEOUT_MS = 5000;

export function useNpmVersion(): NpmVersionState {
  const [version, setVersion] = useState(FALLBACK_VERSION);

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      FETCH_TIMEOUT_MS,
    );

    fetch(NPM_LATEST_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("NPM registry unavailable");
        return res.json() as Promise<unknown>;
      })
      .then((payload) => {
        const parsed = extractValidatedVersion(payload);
        if (!parsed) throw new Error("Invalid package version");
        setVersion(`v${parsed}`);
      })
      .catch(() => {
        setVersion(FALLBACK_VERSION);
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
    shortVersion: toShortVersion(version, FALLBACK_SHORT_VERSION),
  };
}
