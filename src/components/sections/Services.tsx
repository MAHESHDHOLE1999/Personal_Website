import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import SectionHeading from "@/components/layout/SectionHeading";

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative border-t border-line py-20 md:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="02"
          label="Services"
          id="services-title"
          title="What I can build for your business."
          intro="From a first website to the systems a growing business runs on. Each engagement is scoped around the result you need, not a list of hours."
        />

        <ul data-stagger className="hairline-grid mt-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {services.map((s, i) => (
            <li key={s.id} className="group relative flex flex-col p-6 transition-colors duration-300 hover:bg-surface lg:p-8">
              <span className="font-display text-sm text-muted transition-colors group-hover:text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="h-card mt-6 lg:mt-10">{s.title}</h3>
              <p className="mt-3 text-muted">{s.value}</p>
              <ul className="mt-6 flex flex-wrap gap-2 pt-2">
                {s.includes.map((x) => (
                  <li key={x} className="chip">{x}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-line bg-surface p-6 sm:flex-row sm:items-center lg:p-8">
          <p className="max-w-[46ch] text-lg">
            Not sure which fits? Describe the problem and I'll suggest the simplest way to solve it.
          </p>
          <Link to="/#contact" className="btn btn-primary shrink-0" data-magnetic>
            Start a Conversation <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
