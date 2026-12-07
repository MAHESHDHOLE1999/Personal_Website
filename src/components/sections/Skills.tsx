import { skillGroups, specialties } from "@/data/skills";
import SectionHeading from "@/components/layout/SectionHeading";
import TechGraph from "@/components/ui/TechGraph";

export default function Skills() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="relative border-t border-line py-20 md:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Expertise"
          id="expertise-title"
          title="One developer across the whole stack."
          intro="The interface, the server and the data, plus getting it all into production. Grouped by where it sits, with no made-up skill percentages."
        />

        <div className="mt-14 rounded-lg border border-line bg-surface/40 p-6 sm:p-8 lg:mt-20 lg:p-12">
          <p className="eyebrow reveal mb-8 md:mb-10">How the core stack connects</p>
          <TechGraph />
        </div>

        <div data-stagger className="hairline-grid mt-10 md:grid-cols-2 lg:mt-14 lg:grid-cols-5">
          {skillGroups.map((g) => (
            <div key={g.name} className="flex flex-col p-6">
              <h3 className="h-card text-xl">{g.name}</h3>
              <p className="mt-2 text-sm text-muted lg:min-h-[3lh]">{g.summary}</p>
              {/* Phones and tablets: compact tags. Desktop: a column per group. */}
              <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5 lg:mt-6 lg:grid lg:gap-2">
                {g.items.map((t) => (
                  <li key={t} className="chip text-fg lg:border-0 lg:p-0 lg:text-base">{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div data-stagger className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map((s) => (
            <div key={s.title} className="border-l border-accent/50 pl-5">
              <h3 className="font-display font-medium">{s.title}</h3>
              <p className="mt-1 text-sm text-muted">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
