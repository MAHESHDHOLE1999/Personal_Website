import { useEffect, type RefObject } from "react";

const SELECTOR = ".reveal, .reveal-mask, .reveal-frame, .rule, [data-stagger], [data-draw]";

/**
 * Scroll entrances, each played once when its element comes into view:
 *  .reveal         fades up
 *  .reveal-mask    rises out of a mask (section headings)
 *  [data-stagger]  its children fade up one after another (card grids, timelines)
 *  .reveal-frame   a project visual opens from the bottom edge while the picture settles
 *  .rule           a hairline draws from left to right
 *  [data-draw]     SVG lines inside it draw along their length (the technology map)
 *
 * The motion itself is CSS (see "Scroll entrances" in index.css); this hook only adds `.in` when an element
 * enters the viewport. It never reads layout or computed styles, so a page with a hundred entrances costs
 * the same as one with none. The hidden starting state only applies when <html> has the `motion` class,
 * which index.html sets for visitors who haven't asked for reduced motion, so content is never hidden
 * without JavaScript or for reduced-motion users.
 */
export function useReveal(scope: RefObject<HTMLElement>, deps: unknown[] = []) {
  useEffect(() => {
    const root = scope.current;
    if (!root || !document.documentElement.classList.contains("motion")) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
      if (el.classList.contains("in")) return;
      if (el.hasAttribute("data-stagger")) {
        [...el.children].forEach((child, i) => (child as HTMLElement).style.setProperty("--i", String(i)));
      }
      io.observe(el);
    });

    // Masks and frames drop their clip once open, so hover shadows and focus rings are never cut off.
    const settle = (e: TransitionEvent) => {
      const el = e.target as HTMLElement;
      if (e.propertyName === "clip-path" && el.matches(".reveal-mask.in, .reveal-frame.in")) el.classList.add("done");
    };
    root.addEventListener("transitionend", settle);

    return () => {
      io.disconnect();
      root.removeEventListener("transitionend", settle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
