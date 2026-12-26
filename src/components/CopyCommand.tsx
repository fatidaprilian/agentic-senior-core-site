import { useEffect, useRef, useState } from "react";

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

  const statusAnnouncement =
    copyState === "copied"
      ? `Copied ${command}`
      : copyState === "error"
        ? "Copy failed. Select the command and copy manually."
        : "";

  const buttonText =
    copyState === "copied"
      ? "Copied"
      : copyState === "error"
        ? "Copy manually"
        : "Copy";

  if (variant === "inline") {
    return (
      <span className="copy-inline-wrap">
        <button
          type="button"
          className={
            className ? `copy-text-btn ${className}` : "copy-text-btn"
          }
          data-state={copyState}
          onClick={handleCopy}
          aria-label={label ?? `Copy command: ${command}`}
          title={command}
        >
          {buttonText}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {statusAnnouncement}
        </span>
      </span>
    );
  }

  return (
    <div
      className={
        className ? `command-hairline ${className}` : "command-hairline"
      }
    >
      <div className="command-hairline-left">
        <span className="mono-studio ink-accent" aria-hidden="true">
          $
        </span>
        <code title={command}>{command}</code>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        data-state={copyState}
        className="copy-text-btn"
        aria-label={label ?? `Copy command: ${command}`}
      >
        {buttonText}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {statusAnnouncement}
      </span>
    </div>
  );
}
