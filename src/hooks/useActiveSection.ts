import { useEffect, useState } from "react";

const BOTTOM_THRESHOLD_PX = 48;
const TOP_CLEAR_THRESHOLD_PX = 120;

/**
 * Tracks the active section landmark across scroll positions, including explicit
 * detection for the bottommost section when viewport bounds prevent intersection.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const syncScrollEdges = () => {
      if (window.scrollY < TOP_CLEAR_THRESHOLD_PX) {
        setActiveId("");
        return;
      }
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX;
      if (reachedBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? "");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < TOP_CLEAR_THRESHOLD_PX) return;
        const reachedBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - BOTTOM_THRESHOLD_PX;
        if (reachedBottom) return;

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          );

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.6],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    syncScrollEdges();
    window.addEventListener("scroll", syncScrollEdges, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncScrollEdges);
    };
  }, [sectionIds]);

  return activeId;
}
