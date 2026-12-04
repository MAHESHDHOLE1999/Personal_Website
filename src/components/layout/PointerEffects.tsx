import { useEffect, useRef } from "react";
import gsap from "gsap";
import { EASE_FOLLOW, MQ } from "@/lib/motion";

/**
 * Mouse and trackpad only, and never with reduced motion:
 *  - [data-cursor="Label"]  a small label follows the pointer while over the element. The system cursor stays.
 *  - [data-magnetic]        the element leans a few pixels towards the pointer, never far enough to miss a click.
 * Both use event delegation on the document, so components only add an attribute.
 */
export default function PointerEffects() {
  const label = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = label.current!;
    const text = el.firstElementChild as HTMLElement;
    const mql = matchMedia(MQ.finePointer);
    let teardown = () => {};

    const setup = () => {
      teardown();
      if (!mql.matches) return;

      const toX = gsap.quickTo(el, "x", { duration: 0.45, ease: EASE_FOLLOW });
      const toY = gsap.quickTo(el, "y", { duration: 0.45, ease: EASE_FOLLOW });
      let target: Element | null = null;
      let magnet: HTMLElement | null = null;

      const show = (t: Element | null) => {
        if (t === target) return;
        target = t;
        const name = t?.getAttribute("data-cursor");
        if (name) text.textContent = name;
        el.dataset.on = name ? "true" : "false";
      };
      const release = () => {
        if (magnet) gsap.to(magnet, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
        magnet = null;
      };

      const move = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const at = e.target instanceof Element ? e.target : null;
        toX(e.clientX);
        toY(e.clientY);
        // A pressed drag (the split divider) keeps whatever label it started with.
        if (!e.buttons) show(at?.closest("[data-cursor]") ?? null);

        const m = at?.closest<HTMLElement>("[data-magnetic]") ?? null;
        if (m !== magnet) release();
        if (m) {
          magnet = m;
          const r = m.getBoundingClientRect();
          const dx = e.clientX - (r.left + r.width / 2);
          const dy = e.clientY - (r.top + r.height / 2);
          // Capped so even a wide button never drifts out from under the pointer.
          const x = gsap.utils.clamp(-8, 8, dx * 0.2);
          const y = gsap.utils.clamp(-6, 6, dy * 0.3);
          gsap.to(m, { x, y, duration: 0.4, ease: EASE_FOLLOW, overwrite: "auto" });
        }
      };
      const leave = () => {
        show(null);
        release();
      };

      addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      teardown = () => {
        removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
        leave();
      };
    };

    setup();
    mql.addEventListener("change", setup);
    return () => {
      mql.removeEventListener("change", setup);
      teardown();
    };
  }, []);

  return (
    <div ref={label} className="cursor-label" data-on="false" aria-hidden="true">
      <span />
    </div>
  );
}
