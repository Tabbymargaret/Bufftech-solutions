import { useEffect } from "react";

const REVEAL_SELECTOR =
  ".reveal-on-scroll, .reveal-from-left, .reveal-from-right, .reveal-from-bottom";

/**
 * Applies a visible class when reveal elements enter the viewport.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll(REVEAL_SELECTOR);

    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);
}
