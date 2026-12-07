import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";
import { education, publication, spokenLanguages } from "@/data/experience";
import SectionHeading from "@/components/layout/SectionHeading";

const principles = [
  {
    title: "Business first",
    text: "I start with what the product needs to achieve, then choose the simplest technology that gets it there.",
  },
  {
    title: "Whole-product thinking",
    text: "Clean frontend engineering, reliable backend architecture and thoughtful interfaces, designed to fit together.",
  },
  {
    title: "Clear collaboration",
    text: "Plain-language updates, honest estimates and work you can review as it progresses.",
  },
];

function ProfileCard() {
  return (
    <aside aria-label="Profile" className="reveal overflow-hidden rounded-lg border border-line bg-surface">
      <div className={site.portrait ? "relative aspect-[4/3] border-b border-line bg-raised" : "relative aspect-[3/1] border-b border-line bg-raised lg:aspect-[4/3]"}>
        {site.portrait ? (
          <img
            src={site.portrait.src}
            width={site.portrait.width}
            height={site.portrait.height}
            alt={site.portrait.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : (
          // Neutral placeholder until an approved photo is supplied.
          <div className="absolute inset-0 grid place-items-center bg-[linear-gradient(to_right,rgb(245_245_240/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(245_245_240/0.035)_1px,transparent_1px)] bg-[size:24px_24px]">
            <span className="grid h-16 w-16 place-items-center rounded-full border border-line bg-bg font-display text-2xl lg:h-24 lg:w-24 lg:text-3xl font-medium tracking-tight text-fg" aria-hidden="true">
              MD
            </span>
          </div>
        )}
      </div>
      <div className="p-6">
        <p className="font-display text-xl font-medium">Mahesh Dhole</p>
        <p className="text-muted">{site.positioning}</p>
        <dl className="mt-6 grid gap-4 text-sm">
          <div>
            <dt className="meta">Currently</dt>
            <dd className="mt-1">{site.current.title}, {site.current.org}</dd>
          </div>
          <div>
            <dt className="meta">Education</dt>
            <dd className="mt-1">
              {education[0].degree}, {education[0].years}
              <span className="block text-muted">{education[0].school}</span>
            </dd>
          </div>
          <div>
            <dt className="meta">Languages</dt>
            <dd className="mt-1">{spokenLanguages}</dd>
          </div>
        </dl>
      </div>
    </aside>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-20 md:py-28 lg:py-36">
      <div className="shell">
        <SectionHeading
          index="01"
          label="About"
          id="about-title"
          title="More than code. Building solutions that matter."
        />

        <div className="grid-12 mt-14 gap-y-12 lg:mt-20">
          <div className="col-span-4 lg:col-span-6 lg:col-start-4">
            <div className="grid gap-6 text-[1.075rem] leading-relaxed text-muted">
              <p className="reveal text-xl leading-relaxed text-fg">
                I enjoy working at the intersection of technology, design and business requirements. My approach
                combines clean frontend engineering, reliable backend architecture and thoughtful user experiences to
                build practical digital solutions.
              </p>
              <p className="reveal">
                I'm a full-stack developer. Today I work as a Software Developer at KG Tech on Snapitee's e-commerce
                projects, working on multilingual English and Arabic interfaces with Next.js and React. I've also built a
                bilingual CRM for a rental business, led development of an online learning platform, and delivered
                client tools with React, Node.js, Laravel and MongoDB.
              </p>
              <p className="reveal">
                I'm most interested in the problems that sit between people and data: bilingual interfaces, booking
                and billing workflows, dashboards and role-based systems. When something is unclear, I ask; when
                something can be simpler, I make it simpler.
              </p>
            </div>

            <ul data-stagger className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
              {principles.map((p, i) => (
                <li key={p.title} className="grid gap-2 bg-bg p-5 sm:grid-cols-[3rem_1fr] sm:gap-4">
                  <span className="font-display text-sm text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="h-card text-lg">{p.title}</h3>
                    <p className="mt-1 text-muted">{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="reveal mt-12 border-t border-line pt-8">
              <p className="meta">Published research</p>
              <p className="mt-3 font-display text-lg font-medium text-fg">{publication.title}</p>
              <p className="mt-1 text-sm text-muted">{publication.venue}. {publication.detail}</p>
              <a className="link-arrow mt-2 py-2 text-sm" href={publication.url} target="_blank" rel="noopener noreferrer">
                Read the paper <ArrowUpRight size={14} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>

          <div className="col-span-4 lg:col-span-3 lg:col-start-10">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <ProfileCard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
