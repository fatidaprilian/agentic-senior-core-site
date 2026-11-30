import { useRef, type KeyboardEvent } from "react";
import { m } from "motion/react";

export type TabOption<T extends string | number> = {
  id: T;
  label: string;
};

type UnderlineTabsProps<T extends string | number> = {
  tabs: readonly TabOption<T>[];
  activeId: T;
  onSelect: (id: T) => void;
  ariaLabel: string;
  layoutId: string;
  idPrefix: string;
  panelId?: string;
  className?: string;
};

/**
 * Reusable WAI-ARIA APG tablist with ArrowLeft/ArrowRight/Home/End keyboard
 * navigation and GPU-only sliding underline indicator.
 */
export default function UnderlineTabs<T extends string | number>({
  tabs,
  activeId,
  onSelect,
  ariaLabel,
  layoutId,
  idPrefix,
  panelId,
  className,
}: UnderlineTabsProps<T>) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (tabs.length === 0) return;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const targetTab = tabs[nextIndex];
    if (!targetTab) return;
    onSelect(targetTab.id);
    buttonRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className={className ? `tab-list ${className}` : "tab-list"}
      role="tablist"
      aria-label={ariaLabel}
    >
      {tabs.map((tab, index) => {
        const isSelected = tab.id === activeId;
        return (
          <button
            key={String(tab.id)}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-${String(tab.id)}`}
            aria-selected={isSelected}
            aria-controls={panelId}
            tabIndex={isSelected ? 0 : -1}
            className="tab-btn"
            onClick={() => onSelect(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {isSelected ? (
              <m.span
                layoutId={layoutId}
                className="tab-pill-bg"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            ) : null}
            <span className="tab-btn-label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
