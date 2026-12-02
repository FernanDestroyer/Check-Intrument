import { useEffect } from "react";

/**
 * Observe `[data-reveal]` sections so each section reveals only when reached,
 * while ensuring fast scroll or anchor jumps never leave sections stuck hidden.
 */
export function useScrollReveal(mainRef, routeKey = "landing") {
  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;

    const remaining = new Set([...main.querySelectorAll("[data-reveal]")]);
    for (const target of remaining) target.removeAttribute("data-revealed");

    const revealTarget = (target, observer) => {
      target.setAttribute("data-revealed", "");
      remaining.delete(target);
      observer.unobserve(target);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.86) {
            revealTarget(entry.target, observer);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -10% 0px" }
    );

    const checkVisibleOnScroll = () => {
      const cutoff = window.innerHeight * 0.86;
      for (const target of remaining) {
        if (target.getBoundingClientRect().top <= cutoff) {
          revealTarget(target, observer);
        }
      }
    };

    for (const target of remaining) observer.observe(target);
    main.setAttribute("data-motion-ready", "");
    window.addEventListener("scroll", checkVisibleOnScroll, { passive: true });
    checkVisibleOnScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", checkVisibleOnScroll);
      main.removeAttribute("data-motion-ready");
      for (const target of main.querySelectorAll("[data-reveal]")) {
        target.removeAttribute("data-revealed");
      }
    };
  }, [mainRef, routeKey]);
}
