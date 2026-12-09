import { useEffect } from "react";
import Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Smoothly glides to a target vertical scroll offset using the active Lenis
 * instance when available, falling back cleanly when reduced motion is active.
 */
export function scrollToPosition(top: number, duration = 1.25): void {
  if (typeof window === "undefined") return;
  if (activeLenis) {
    activeLenis.scrollTo(top, { duration });
    return;
  }
  window.scrollTo({ top, behavior: "auto" });
}

/**
 * Smoothly scrolls to a DOM element with a fixed header offset.
 */
export function scrollToElement(
  el: HTMLElement | null,
  offset = -88,
  duration = 1.3,
): void {
  if (typeof window === "undefined" || !el) return;
  if (activeLenis) {
    activeLenis.scrollTo(el, { offset, duration });
    return;
  }
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
  window.scrollTo({ top, behavior: "auto" });
}

/**
 * Configures inertial Lenis smooth scrolling paired with reduced-motion
 * listener cleanup and smooth same-page anchor navigation.
 */
export function useSmoothScroll(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenisInstance: Lenis | null = null;
    let rafId: number | null = null;

    const destroyLenis = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (lenisInstance) {
        lenisInstance.destroy();
        lenisInstance = null;
      }
      activeLenis = null;
    };

    const initLenis = () => {
      destroyLenis();
      if (motionQuery.matches) return;

      lenisInstance = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      activeLenis = lenisInstance;

      const raf = (time: number) => {
        if (!lenisInstance) return;
        lenisInstance.raf(time);
        rafId = window.requestAnimationFrame(raf);
      };
      rafId = window.requestAnimationFrame(raf);
    };

    initLenis();

    const handleMotionChange = () => {
      initLenis();
    };
    motionQuery.addEventListener("change", handleMotionChange);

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
      if (hash === "#top") {
        scrollToPosition(0, 1.35);
      } else {
        scrollToElement(sectionEl, -88, 1.35);
      }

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
      motionQuery.removeEventListener("change", handleMotionChange);
      destroyLenis();
    };
  }, []);
}
