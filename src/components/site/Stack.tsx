import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { layers, otherSkills, projects } from "@/data/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const base = (t: string) => t.replace(/ [\d.]+$/, "");

export default function Stack() {
  const root = useRef<HTMLElement>(null);
  const [pick, setPick] = useState<string | null>(null);
  const used = projects.find((p) => p.id === pick)?.tech.map(base);

  useGSAP(
    () => {
      // Scrolling lifts the three layers apart, from one closed slab to an open stack.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".plates",
          { "--gap": 0.08, "--tilt": "64deg", "--spin": "-52deg" },
          {
            "--gap": 1,
            "--tilt": "56deg",
            "--spin": "-32deg",
            ease: "none",
            scrollTrigger: { trigger: ".plates", start: "top 95%", end: "center 55%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title" ref={root}>
      <div className="wrap stack-grid">
        <div className="stack-copy">
          <h2 id="stack-title" className="rise">My stack</h2>
          <p className="lede">The screen, the server and the data: I work on all three. Pick a project to see what it uses.</p>
          <div className="picker" role="group" aria-label="Highlight a project">
            {projects.map((p) => (
              <button key={p.id} type="button" aria-pressed={pick === p.id} onClick={() => setPick(pick === p.id ? null : p.id)}>
                {p.title}
              </button>
            ))}
          </div>
          <dl className="skills">
            {otherSkills.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </div>
        <div className="plates">
          {layers.map((l) => (
            <div className="plate" key={l.name}>
              <h3>{l.name}</h3>
              <ul>
                {l.tech.map((t) => (
                  <li key={t} data-off={used && !used.includes(t) ? "" : undefined} data-on={used?.includes(t) ? "" : undefined}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
