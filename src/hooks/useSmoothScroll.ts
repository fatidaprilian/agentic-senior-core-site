import { useEffect } from "react";

/**
 * Handles same-page anchor jumps with native smooth scrolling when reduced motion
 * is not requested, updating browser history and skip-link focus cleanly.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleAnchorClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest('a[href^="#"]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const sectionEl = document.getElementById(hash.slice(1));
      if (!sectionEl) return;

      event.preventDefault();
      sectionEl.scrollIntoView({
        behavior: motionQuery.matches ? "auto" : "smooth",
        block: "start",
      });

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }

      if (hash === "#main-content") {
        sectionEl.setAttribute("tabindex", "-1");
        sectionEl.focus({ preventScroll: true });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);
}
