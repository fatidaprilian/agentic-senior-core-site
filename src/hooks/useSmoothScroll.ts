import { useEffect } from "react";
import Lenis from "lenis";

const NAVBAR_OFFSET_PX = -76;

/**
 * Enables buttery-smooth inertial wheel scrolling via Lenis when the user
 * does not prefer reduced motion, and handles same-page anchor jumps cleanly.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafId: number | null = null;

    const stopLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    const startLenis = () => {
      if (motionQuery.matches || lenis) return;
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });

      const tick = (time: number) => {
        if (!lenis) return;
        lenis.raf(time);
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMotionPreference = () => {
      if (motionQuery.matches) {
        stopLenis();
      } else {
        startLenis();
      }
    };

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
      if (lenis) {
        lenis.scrollTo(sectionEl, { offset: NAVBAR_OFFSET_PX });
      } else {
        sectionEl.scrollIntoView({
          behavior: motionQuery.matches ? "auto" : "smooth",
          block: "start",
        });
      }

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }

      if (hash === "#main-content") {
        sectionEl.setAttribute("tabindex", "-1");
        sectionEl.focus({ preventScroll: true });
      }
    };

    startLenis();
    motionQuery.addEventListener("change", handleMotionPreference);
    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      motionQuery.removeEventListener("change", handleMotionPreference);
      stopLenis();
    };
  }, []);
}
