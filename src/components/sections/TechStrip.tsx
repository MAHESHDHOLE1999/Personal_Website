import { coreStack } from "@/data/skills";

/** Compact credibility strip: the core technologies, set in type. No logos, no endorsements. */
export default function TechStrip() {
  return (
    <section aria-labelledby="stack-strip-title" className="relative mt-20 border-y border-line bg-surface/40 lg:mt-28">
      <div className="shell flex flex-col gap-4 py-7 lg:flex-row lg:items-center lg:gap-10">
        <h2 id="stack-strip-title" className="eyebrow shrink-0">Core stack</h2>
        <ul data-stagger className="flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-lg text-fg/90 lg:gap-x-8 lg:text-xl">
          {coreStack.map((t, i) => (
            <li key={t} className="flex items-center gap-6 lg:gap-8">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />}
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
