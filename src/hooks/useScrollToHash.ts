import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Router links like "/#work" change the URL but don't scroll on their own. This scrolls to the target
 * (or to the top for a new page) and moves focus there, so keyboard and screen reader users follow along.
 */
export function useScrollToHash() {
  const { hash, pathname, key } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // Wait a frame so a freshly rendered page has laid out.
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!el) return;
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: still ? "instant" : "smooth", block: "start" });
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(raf);
  }, [hash, pathname, key]);
}
