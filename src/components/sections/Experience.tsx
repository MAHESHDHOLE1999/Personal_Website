import { Plus } from "lucide-react";
import { jobs } from "@/data/experience";
import SectionHeading from "@/components/layout/SectionHeading";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative border-t border-line py-20 md:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="05"
          label="Experience"
          id="experience-title"
          title="Where I've been building."
          intro="From internship to e-commerce platforms: product work, client projects and leading delivery."
        />

        <ol data-stagger className="mt-14 border-b border-line lg:mt-20">
          {jobs.map((j, i) => (
            <li key={j.company} className="relative">
              <span className="rule absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
              <details name="jobs" open={i === 0} className="group">
                <summary className="grid-12 cursor-pointer list-none items-baseline gap-y-2 py-6 transition-colors hover:bg-surface/50 lg:py-8 [&::-webkit-details-marker]:hidden">
                  <span className="col-span-4 flex items-center gap-2 font-display text-sm text-muted lg:col-span-3">
                    {j.current && <span className="dot" aria-hidden="true" />}
                    {j.period ?? "Previous role"}
                  </span>
                  <span className="col-span-3 lg:col-span-8">
                    <span className="block font-display text-[clamp(1.35rem,1.1rem+1vw,1.9rem)] font-medium leading-tight tracking-[-0.02em]">
                      {j.company}
                    </span>
                    <span className="mt-1 block text-muted">
                      {j.title}
                      {j.context && <> · {j.context}</>}
                      {j.place && <> · {j.place}</>}
                    </span>
                  </span>
                  <span className="col-span-1 flex justify-end self-center">
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:text-accent">
                      <Plus size={18} aria-hidden="true" />
                    </span>
                  </span>
                </summary>
                <div className="grid-12 pb-8">
                  <ul className="ticks col-span-4 lg:col-span-7 lg:col-start-4">
                    {j.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
