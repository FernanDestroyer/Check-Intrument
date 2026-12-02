import { useEffect } from "react";

export function useScrollReveal(mainRef) {
  useEffect(() => {
    const main = mainRef.current;
    if (!main || !("IntersectionObserver" in window)) return;

    const targets = [...main.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.16 });

    for (const target of targets) observer.observe(target);
    main.setAttribute("data-motion-ready", "");
    return () => {
      observer.disconnect();
      main.removeAttribute("data-motion-ready");
      for (const target of targets) target.removeAttribute("data-revealed");
    };
  }, [mainRef]);
}
