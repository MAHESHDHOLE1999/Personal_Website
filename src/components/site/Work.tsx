import { useMemo, useRef, useState, type FocusEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import qrcode from "qrcode-generator";
import { contact, projects, systems } from "@/data/portfolio";
import Split from "./Split";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const versions = [
  { title: "Product manual", lines: [92, 78, 86, 60] },
  { title: "Manual, revised", lines: [70, 94, 52, 88] },
  { title: "Safety update", lines: [84, 46, 90, 72] },
];

function QrFront({ version }: { version: number }) {
  const { path, size } = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(contact.site);
    qr.make();
    const n = qr.getModuleCount();
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { path: d, size: n };
  }, []);
  const doc = versions[version];
  return (
    <div className="qr-front">
      <svg viewBox={`-3 -3 ${size + 6} ${size + 6}`} role="img" aria-label="QR code that opens this portfolio">
        <path d={path} fill="#121212" shapeRendering="crispEdges" />
      </svg>
      <div className="doc" key={version}>
        <b>{doc.title}</b>
        {doc.lines.map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}
        <span>Version {version + 1}</span>
      </div>
    </div>
  );
}

export default function Work() {
  const root = useRef<HTMLElement>(null);
  const [version, setVersion] = useState(0);

  useGSAP(
    () => {
      // Each project settles back as the next one slides over it.
      gsap.matchMedia().add("(min-width: 1000px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)", () => {
        const all = gsap.utils.toArray<HTMLElement>(".project");
        all.slice(0, -1).forEach((p, i) => {
          gsap.to(p.querySelector(".project-in"), {
            scale: 0.93,
            opacity: 0.35,
            ease: "none",
            scrollTrigger: {
              // The sticky panel's own position moves, so progress is read from the section instead.
              trigger: root.current,
              start: () => `top+=${p.offsetHeight * i + (root.current!.querySelector<HTMLElement>(".work-head")?.offsetHeight ?? 0)} top`,
              end: () => `+=${all[i + 1].offsetHeight}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
        });
      });
    },
    { scope: root },
  );

  // Panels stack, so a focused control can sit underneath the next one. Bring its panel back into view.
  const uncover = (e: FocusEvent<HTMLElement>) => {
    const panel = e.currentTarget;
    const next = panel.nextElementSibling;
    if (!(e.target as HTMLElement).matches(":focus-visible") || getComputedStyle(panel).position !== "sticky") return;
    if (!next || next.getBoundingClientRect().top > innerHeight - 4) return;
    let top = root.current!.getBoundingClientRect().top + scrollY;
    for (let el = panel.previousElementSibling as HTMLElement | null; el; el = el.previousElementSibling as HTMLElement | null)
      top += el.offsetHeight;
    scrollTo({ top, behavior: "instant" });
  };

  const fronts = {
    qr: <QrFront version={version} />,
    technogate: <img className="shot" src="/images/technogate.webp" width={1200} height={2420} loading="lazy" draggable={false} alt="TechnoGate home page with course listings" />,
    evens: <img className="shot" src="/images/evens.webp" width={1330} height={650} loading="lazy" draggable={false} alt="E-Vens e-waste recycler home page" />,
  };

  return (
    <section id="work" className="work" aria-labelledby="work-title" ref={root}>
      <div className="wrap work-head">
        <h2 id="work-title" className="rise">Work, inside and out</h2>
        <p className="rise">Three projects. Drag the line on each one to see what runs behind the screen.</p>
      </div>
      {projects.map((p) => (
        <article key={p.id} className={`project project-${p.id}`} onFocus={uncover}>
          <div className="project-in wrap">
            <div className="project-text">
              <h3>{p.title}</h3>
              <p className="meta">{p.role}, {p.period}</p>
              <p className="lede">{p.summary}</p>
              <ul className="points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              {p.id === "qr" && (
                <div className="demo">
                  <button className="button" type="button" onClick={() => setVersion((version + 1) % versions.length)}>
                    Replace the PDF
                  </button>
                  <p aria-live="polite">
                    {version === 0 ? "Try it. The QR code won't change." : `Version ${version + 1} is live. Same code, same link.`}
                  </p>
                </div>
              )}
            </div>
            <Split
              label={`Compare the back end and front end of ${p.title}`}
              className="project-split"
              rest={49}
              front={fronts[p.id]}
              back={
                <div className="system">
                  <ol>
                    {systems[p.id].map((s) => (
                      <li key={s.tech}>
                        <strong>{s.tech}</strong>
                        <span>{p.id === "qr" && s.tech === "MySQL" ? `Version ${version + 1} is the current file` : s.does}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              }
            />
          </div>
        </article>
      ))}
    </section>
  );
}
