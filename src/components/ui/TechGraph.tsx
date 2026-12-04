import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { techGraph, type TechNode } from "@/data/skills";
import { EASE, MQ } from "@/lib/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const { groups, edges } = techGraph;
const groupOf = new Map(groups.flatMap((g) => g.items.map((n) => [n.name, g.name] as const)));
const neighbours = (name: string) =>
  new Set(edges.flatMap(([a, b]) => (a === name ? [b] : b === name ? [a] : [])));
const id = (name: string) => `tg-${name.toLowerCase().replace(/[^a-z]+/g, "")}`;

type Box = { left: number; top: number; right: number; height: number };

/** Layout position inside the map. Offsets ignore transforms, so entrance animations can't skew the lines. */
function boxOf(el: HTMLElement, root: HTMLElement): Box {
  let left = 0;
  let top = 0;
  for (let n: HTMLElement | null = el; n && n !== root; n = n.offsetParent as HTMLElement | null) {
    left += n.offsetLeft;
    top += n.offsetTop;
  }
  return { left, top, right: left + el.offsetWidth, height: el.offsetHeight };
}

/** A bezier between two pills: across columns side to side, within a column as a loop on the left. */
function curve(a: Box, b: Box, same: boolean) {
  const ay = a.top + a.height / 2;
  const by = b.top + b.height / 2;
  if (same) return `M${a.left} ${ay} C${a.left - 26} ${ay} ${b.left - 26} ${by} ${b.left} ${by}`;
  const dx = (b.left - a.right) / 2;
  return `M${a.right} ${ay} C${a.right + dx} ${ay} ${b.left - dx} ${by} ${b.left} ${by}`;
}

/**
 * The core stack as a small map: frontend, backend, database, with the connections between them.
 * Hover or focus a technology to trace its connections; click to keep it selected. On phones the lines are
 * hidden (they would cross wrapped rows) and the highlight and description carry the same information.
 */
export default function TechGraph() {
  const root = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const focus = hover ?? picked;
  const lit = focus ? neighbours(focus).add(focus) : null;
  const note: TechNode | undefined = groups.flatMap((g) => g.items).find((n) => n.name === focus);

  // Measure the pills and draw the lines; again whenever the layout changes.
  useLayoutEffect(() => {
    const el = root.current!;
    const measure = () => {
      if (!matchMedia(MQ.wide).matches) return setPaths([]);
      const at = (n: string) => boxOf(el.querySelector<HTMLElement>(`#${id(n)}`)!, el);
      setPaths(edges.map(([a, b]) => curve(at(a), at(b), groupOf.get(a) === groupOf.get(b))));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  // Lines draw in once, after the pills have arrived.
  const drawn = useRef(false);
  useGSAP(
    () => {
      if (!paths.length || drawn.current) return;
      drawn.current = true;
      gsap.matchMedia().add(MQ.motion, () => {
        gsap.fromTo(
          ".tg-edge",
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: 1.4,
            ease: EASE,
            stagger: 0.08,
            delay: 0.3,
            clearProps: "strokeDasharray,strokeDashoffset",
            scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
          },
        );
      });
    },
    { scope: root, dependencies: [paths.length] },
  );

  return (
    <div
      ref={root}
      className="tg relative"
      data-focus={focus ?? undefined}
      onKeyDown={(e) => e.key === "Escape" && setPicked(null)}
    >
      <svg className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible md:block" aria-hidden="true">
        {paths.map((d, i) => {
          const on = lit && (edges[i][0] === focus || edges[i][1] === focus) ? "" : undefined;
          return (
            <g key={edges[i].join()}>
              <path className="tg-edge" d={d} pathLength={1} data-lit={on} />
              <path className="tg-pulse" d={d} pathLength={400} data-lit={on} />
            </g>
          );
        })}
      </svg>

      <div className="relative grid gap-y-8 md:grid-cols-3 md:gap-x-[clamp(4rem,10vw,9rem)]">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="meta mb-4">{g.name}</h3>
            <ul data-stagger className="flex flex-wrap items-start gap-3 md:flex-col md:gap-5">
              {g.items.map((n) => (
                <li key={n.name}>
                  <button
                    id={id(n.name)}
                    type="button"
                    className="tg-node"
                    aria-pressed={picked === n.name}
                    aria-describedby={`${id(n.name)}-note`}
                    data-lit={lit?.has(n.name) ? "" : undefined}
                    onClick={() => setPicked(picked === n.name ? null : n.name)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover(n.name)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(n.name)}
                    onBlur={() => setHover(null)}
                  >
                    {n.name}
                  </button>
                  <span id={`${id(n.name)}-note`} className="sr-only">
                    {n.note} Connects to {[...neighbours(n.name)].join(", ")}.
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-10 min-h-[3lh] max-w-[52ch] text-sm text-muted md:mt-12 md:min-h-[2lh]" aria-hidden="true">
        {note ? (
          <>
            <span className="font-display text-fg">{note.name}</span> · {note.note}
          </>
        ) : (
          "Hover or select a technology to trace how it connects to the rest of the stack."
        )}
      </p>
    </div>
  );
}
