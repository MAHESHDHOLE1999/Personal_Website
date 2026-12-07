import { testimonials } from "@/data/site";

/** Renders nothing until genuine, attributable testimonials are added to src/data/site.ts. */
export default function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative border-t border-line py-20 md:py-28 lg:py-36">
      <div className="shell">
        <h2 id="testimonials-title" className="eyebrow mb-12">Kind words</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} className="reveal rounded-lg border border-line bg-surface p-8">
              <figure>
                <blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-muted">
                  <span className="text-fg">{t.name}</span>, {t.role}
                  {t.company && <>, {t.company}</>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
