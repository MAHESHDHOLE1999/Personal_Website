import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

type Props = {
  front: ReactNode;
  back: ReactNode;
  /** Accessible name for the slider. */
  label: string;
  backLabel?: string;
  frontLabel?: string;
  className?: string;
  /** Where the divider rests, in percent. A function can measure the laid-out element. */
  rest?: number | ((el: HTMLElement) => number);
  /** Label for the desktop cursor while over the frame. */
  cursor?: string;
};

/**
 * Two layers sharing one frame: the back layer shows left of the divider, the front layer right of it.
 * A range input sits behind the visible knob, so keyboard and screen reader users get the same control.
 */
export default function Split({
  front,
  back,
  label,
  backLabel = "System",
  frontLabel = "Interface",
  className,
  rest = 42,
  cursor = "Drag to compare",
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const touched = useRef(false);
  const pos = useRef({ v: 100 });

  const apply = () => {
    const v = Math.max(0, Math.min(100, pos.current.v));
    root.current?.style.setProperty("--split", `${v}%`);
    if (range.current) {
      range.current.value = String(v);
      range.current.setAttribute("aria-valuetext", `${Math.round(v)}% ${backLabel}, ${Math.round(100 - v)}% ${frontLabel}`);
    }
  };
  const set = (v: number) => {
    touched.current = true;
    gsap.killTweensOf(pos.current);
    pos.current.v = v;
    apply();
  };

  useEffect(() => {
    const el = root.current!;
    const state = pos.current;
    const target = () => (typeof rest === "function" ? rest(el) : rest);
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let started = still;
    state.v = still ? target() : 100;
    apply();
    // Sweep across once when first seen: it shows there are two layers and that the line moves.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (started || touched.current) return;
        started = true;
        gsap.to(state, { v: target(), duration: 1.6, ease: "expo.inOut", onUpdate: apply });
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const ro = new ResizeObserver(() => {
      if (touched.current || !started || gsap.isTweening(state)) return;
      state.v = target();
      apply();
    });
    ro.observe(el);
    return () => {
      io.disconnect();
      ro.disconnect();
      gsap.killTweensOf(state);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A mouse can drag from anywhere on the frame; touch only from the handle, so the page still scrolls.
  const drag = (e: PointerEvent<HTMLDivElement>) => {
    if (e.type === "pointerdown") {
      const onHandle = e.target instanceof Element && e.target.closest(".split-handle");
      if (e.button !== 0 || (e.pointerType !== "mouse" && !onHandle)) return;
      if (!onHandle) e.preventDefault(); // no text selection while dragging
      e.currentTarget.setPointerCapture(e.pointerId);
    } else if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const box = root.current!.getBoundingClientRect();
    set(((e.clientX - box.left) / box.width) * 100);
  };

  return (
    <div
      ref={root}
      className={cn("split relative", className)}
      data-cursor={cursor}
      onPointerDown={drag}
      onPointerMove={drag}
    >
      <div className="split-front">{front}</div>
      <div className="split-back">{back}</div>
      <input
        ref={range}
        className="split-range"
        type="range"
        min={0}
        max={100}
        step={2}
        defaultValue={100}
        aria-label={label}
        onChange={(e) => set(Number(e.target.value))}
      />
      <div className="split-handle" aria-hidden="true">
        <span className="split-tag tag-back">{backLabel}</span>
        <span className="split-knob">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
          </svg>
        </span>
        <span className="split-tag tag-front">{frontLabel}</span>
      </div>
    </div>
  );
}
