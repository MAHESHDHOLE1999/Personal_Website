import { process } from "@/data/site";
import SectionHeading from "@/components/layout/SectionHeading";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="relative border-t border-line py-20 md:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="06"
          label="Process"
          id="process-title"
          title="A clear process. Better outcomes."
          intro="Four stages, each with something you can see and approve before the next one starts."
        />

        <div className="relative mt-14 lg:mt-20">
          {/* The connecting line on wide screens draws across before the steps arrive. */}
          <span className="rule absolute left-0 right-0 top-[1.25rem] hidden h-px bg-line lg:block" aria-hidden="true" />
          <ol data-stagger className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {process.map((s) => (
            <li key={s.step} className="relative">
              <span className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-bg font-display text-sm text-accent">
                {s.step}
              </span>
              <h3 className="h-card mt-6">{s.title}</h3>
              <p className="mt-3 text-muted">{s.text}</p>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
