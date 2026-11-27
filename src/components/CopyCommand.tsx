import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";

type CopyState = "idle" | "copied" | "error";

type CopyCommandProps = {
  command: string;
  label?: string;
  className?: string;
};

const FEEDBACK_TIMEOUT_MS = 1800;

export default function CopyCommand({
  command,
  label,
  className,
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

  return (
    <div className={className ? `command-box ${className}` : "command-box"}>
      <code title={command}>{command}</code>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={label ?? `Copy command: ${command}`}
        aria-live="polite"
      >
        {copyState === "copied" ? (
          <span className="command-btn-label">
            <Check size={15} aria-hidden="true" /> Copied
          </span>
        ) : copyState === "error" ? (
          <span className="command-btn-label">
            <AlertCircle size={15} aria-hidden="true" /> Copy failed
          </span>
        ) : (
          <span className="command-btn-label">
            <Copy size={15} aria-hidden="true" /> Copy
          </span>
        )}
      </button>
    </div>
  );
}
