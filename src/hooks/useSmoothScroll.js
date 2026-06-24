import { useCallback } from "react";

function getHeaderHeight() {
  return (
    parseInt(
      getComputedStyle(document.documentElement).getPropertyValue("--header-height"),
      10
    ) || 72
  );
}

/**
 * Smooth-scroll to an in-page anchor, offset for the sticky header.
 */
export function useSmoothScroll() {
  const scrollTo = useCallback((href, onComplete) => {
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    const top = target.getBoundingClientRect().top + window.scrollY - getHeaderHeight();
    window.scrollTo({ top, behavior: "smooth" });
    onComplete?.();
  }, []);

  const handleAnchorClick = useCallback(
    (event, href, onComplete) => {
      if (!href || href === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        onComplete?.();
        return;
      }

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      scrollTo(href, onComplete);
    },
    [scrollTo]
  );

  return { scrollTo, handleAnchorClick };
}
