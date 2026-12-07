import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import Split from "@/components/ui/Split";
import UiSketch from "@/components/ui/UiSketch";
import CodePanel from "@/components/ui/CodePanel";
import CodePortrait from "@/components/ui/CodePortrait";

const headline = ["Building digital", "experiences that move", "businesses forward."];

/** Photo on the front, the same face redrawn in code on the back. Only used once a portrait is approved. */
function PortraitSplit() {
  const p = site.portrait!;
  return (
    <Split
      label="Compare the photo and code versions of the portrait"
      backLabel="Code"
      frontLabel="Photo"
      className="absolute inset-0 overflow-hidden rounded-lg border border-line"
      rest={50}
      front={
        <img
          className="absolute inset-0 h-full w-full bg-surface object-cover object-top"
          src={p.src}
          srcSet={p.srcSet}
          sizes="(min-width: 1024px) 40vw, 92vw"
          width={p.width}
          height={p.height}
          alt={p.alt}
          draggable={false}
          {...{ fetchpriority: "high" }}
        />
      }
      back={
        <div className="absolute inset-0 bg-bg">
          <CodePortrait src={p.src} />
        </div>
      }
    />
  );
}

/** Until a portrait is approved: a neutral interface composition with its code behind it. */
function ProductSplit() {
  return (
    <Split
      label="Compare the interface and the code behind it"
      className="absolute inset-0 overflow-hidden rounded-lg border border-line"
      rest={44}
      front={<UiSketch variant="hero" />}
      back={<CodePanel />}
    />
  );
}

export default function Hero() {

  // The intro (headline lines rising out of their masks, then copy, CTAs and the visual opening) is CSS:
  // see "Hero intro" in index.css. It starts on first paint and reads nothing from the page, so it can't
  // delay the main thread or the largest paint.
  return (
    <section id="home" aria-labelledby="hero-title" className="relative pt-[calc(var(--header-h)+2.5rem)] lg:pt-[calc(var(--header-h)+4rem)]">
      <div className="shell">
        <p className="hero-chip mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-surface/60 py-1.5 pl-3 pr-4 text-sm text-muted">
          <span className="dot" aria-hidden="true" /> {site.availability}
        </p>
        <h1 id="hero-title" className="h-display">
          {headline.map((l, i) => (
            <span key={l} className="hero-line block overflow-hidden pb-[0.06em]">
              <span className="block" style={{ "--l": i } as CSSProperties}>{l}</span>
            </span>
          ))}
        </h1>
      </div>

      <div className="shell grid-12 mt-10 items-start gap-y-12 lg:mt-14">
        <div className="col-span-4 lg:col-span-5 lg:pr-8 lg:pt-2">
          <p className="hero-fade lede">
            I'm Mahesh Dhole, a full-stack developer building modern web applications, e-commerce platforms and
            digital solutions that help businesses grow.
          </p>
          <div className="hero-cta mt-10 flex flex-wrap gap-3">
            <Link to="/#contact" className="btn btn-primary" data-magnetic>
              Let's Discuss Your Project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/#work" className="btn btn-ghost">
              Explore My Work <ArrowDownRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className={site.portrait ? "col-span-4 lg:col-span-5 lg:col-start-8" : "col-span-4 lg:col-span-7 lg:col-start-6"}>
          <div className={site.portrait ? "hero-frame relative aspect-[4/5] w-full" : "hero-frame relative aspect-[4/3] w-full lg:aspect-[16/10]"}>
            {site.portrait ? <PortraitSplit /> : <ProductSplit />}
          </div>
          <p className="hero-caption mt-3 text-xs text-muted">
            {site.portrait
              ? "Drag the divider: the same portrait, redrawn in code."
              : "Illustrative interface. Drag the divider to see the code behind it."}
          </p>
        </div>
      </div>

      <div className="shell mt-16 lg:mt-24">
        <dl className="hero-fade hairline-grid sm:grid-cols-3">
          <div className="p-5 lg:p-6">
            <dt className="meta">Currently</dt>
            <dd className="mt-2 text-fg">
              {site.current.title}, {site.current.org}
              <span className="block text-sm text-muted">{site.current.context}</span>
            </dd>
          </div>
          <div className="p-5 lg:p-6">
            <dt className="meta">Focus</dt>
            <dd className="mt-2 text-fg">
              Web apps, e-commerce and business systems
              <span className="block text-sm text-muted">Frontend, backend and data</span>
            </dd>
          </div>
          <div className="p-5 lg:p-6">
            <dt className="meta">Working with</dt>
            <dd className="mt-2 text-fg">
              Founders, businesses and agencies
              <span className="block text-sm text-muted">Remote · {site.markets.join(" · ")}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
