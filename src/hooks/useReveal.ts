import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DUR, EASE, MQ, STAGGER } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const START = "top 90%";

/**
 * Scroll entrances, each played once when its element comes into view:
 *  .reveal         fades up
 *  .reveal-mask    rises out of a mask (section headings)
 *  [data-stagger]  its children fade up one after another (card grids, timelines)
 *  .reveal-frame   a project visual opens from the bottom edge while the picture settles
 *  .rule           a hairline draws from left to right
 * Only opacity, transform and clip-path change, so nothing shifts the layout. Reduced-motion users get
 * none of it; on small screens the movement is shorter and frames simply fade.
 */
export function useReveal(scope: RefObject<HTMLElement>, deps: unknown[] = []) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ motion: MQ.motion, wide: MQ.wide }, (ctx) => {
        const { motion, wide } = ctx.conditions as { motion: boolean; wide: boolean };
        if (!motion) return;
        const y = wide ? 28 : 16;
        const q = gsap.utils.toArray<HTMLElement>;

        q(".reveal").forEach((el) => {
          gsap.from(el, { y, opacity: 0, duration: DUR, ease: EASE, scrollTrigger: { trigger: el, start: START, once: true } });
        });

        q(".reveal-mask").forEach((el) => {
          gsap.from(el, {
            yPercent: wide ? 40 : 24,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.1,
            ease: EASE,
            clearProps: "clipPath",
            scrollTrigger: { trigger: el, start: START, once: true },
          });
        });

        q("[data-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y,
            opacity: 0,
            duration: DUR,
            ease: EASE,
            stagger: wide ? STAGGER : 0.05,
            scrollTrigger: { trigger: group, start: START, once: true },
          });
        });

        q(".reveal-frame").forEach((el) => {
          const trigger = { trigger: el, start: "top 85%", once: true };
          if (!wide) {
            gsap.from(el, { opacity: 0, y, duration: DUR, ease: EASE, scrollTrigger: trigger });
            return;
          }
          gsap
            .timeline({ scrollTrigger: trigger, defaults: { duration: 1.3, ease: EASE } })
            .from(el, { clipPath: "inset(18% 0% 0% 0% round 8px)", opacity: 0, clearProps: "clipPath" })
            .from(el.querySelector(".split-front"), { scale: 1.08, clearProps: "transform" }, 0);
        });

        q(".rule").forEach((el) => {
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.2,
            ease: EASE,
            scrollTrigger: { trigger: el, start: "top 95%", once: true },
          });
        });
      });

      // Opening an accordion or showing a form error changes the page height: re-measure triggers.
      let wait = 0;
      const ro = new ResizeObserver(() => {
        clearTimeout(wait);
        wait = window.setTimeout(() => ScrollTrigger.refresh(), 200);
      });
      if (scope.current) ro.observe(scope.current);
      return () => {
        clearTimeout(wait);
        ro.disconnect();
      };
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  );
}
