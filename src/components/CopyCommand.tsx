import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied" | "error";

type CopyCommandProps = {
  command: string;
  label?: string;
  className?: string;
  variant?: "default" | "inline";
};

const FEEDBACK_TIMEOUT_MS = 1800;

export default function CopyCommand({
  command,
  label,
  className,
  variant = "default",
}: CopyCommandProps) {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const scheduleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopyState("idle");
      timerRef.current = null;
    }, FEEDBACK_TIMEOUT_MS);
  };

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(command);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    scheduleReset();
  };

  if (variant === "inline") {
    return (
      <button
        type="button"
        className={className ? `inline-copy-btn ${className}` : "inline-copy-btn"}
        onClick={handleCopy}
        aria-label={label ?? `Copy command: ${command}`}
        aria-live="polite"
        title={command}
      >
        {copyState === "copied" ? (
          <Check
            size={13}
            style={{ color: "var(--accent-live)", flexShrink: 0 }}
            aria-hidden="true"
          />
        ) : copyState === "error" ? (
          <AlertCircle
            size={13}
            style={{ color: "var(--accent)", flexShrink: 0 }}
            aria-hidden="true"
          />
        ) : (
          <Copy size={13} style={{ flexShrink: 0 }} aria-hidden="true" />
        )}
        <span className="inline-copy-text">
          {copyState === "copied"
            ? "Copied"
            : copyState === "error"
              ? "Failed"
              : "Copy"}
        </span>
      </button>
    );
  }

  return (
    <div className={className ? `command-box ${className}` : "command-box"}>
      <span className="command-prefix" aria-hidden="true">
        $
      </span>
      <code title={command}>{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        data-state={copyState}
        className="command-copy-btn"
        aria-label={label ?? `Copy command: ${command}`}
        aria-live="polite"
      >
        {copyState === "copied" ? (
          <>
            <Check size={15} aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : copyState === "error" ? (
          <>
            <AlertCircle size={15} aria-hidden="true" />
            <span>Copy failed</span>
          </>
        ) : (
          <>
            <Copy size={15} aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
