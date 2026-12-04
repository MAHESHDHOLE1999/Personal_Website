import { useRef, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Globe } from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReveal } from "@/hooks/useReveal";
import ProjectSplit from "@/components/projects/ProjectSplit";
import { QrControls } from "@/components/projects/QrDemo";
import { qrVersions } from "@/components/projects/qrVersions";
import NotFound from "./NotFound";

function Row({ label, children }: { label: string; children: ReactNode }) {
  const id = `cs-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <section aria-labelledby={id} className="grid-12 gap-y-4 border-t border-line py-12 lg:py-16">
      <h2 id={id} className="eyebrow reveal col-span-4 self-start lg:col-span-3">{label}</h2>
      <div className="reveal col-span-4 lg:col-span-8 lg:col-start-5">{children}</div>
    </section>
  );
}

function Study({ slug }: { slug: string }) {
  const project = getProject(slug)!;
  const cs = project.caseStudy;
  const root = useRef<HTMLDivElement>(null);
  const [version, setVersion] = useState(0);
  const i = projects.indexOf(project);
  const next = projects[(i + 1) % projects.length];

  usePageMeta({
    title: `${project.title}: ${project.category} | Mahesh Dhole`,
    description: project.summary,
    path: `/work/${project.slug}`,
  });
  useReveal(root, [slug]);

  return (
    <div ref={root} className="pt-[calc(var(--header-h)+2rem)] lg:pt-[calc(var(--header-h)+3.5rem)]">
      <article aria-labelledby="cs-title">
        <header className="shell">
          <nav aria-label="Breadcrumb" className="reveal">
            <ol className="flex items-center gap-2 text-sm text-muted">
              <li><Link to="/#work" className="inline-flex min-h-11 items-center gap-2 hover:text-fg"><ArrowLeft size={14} aria-hidden="true" /> Work</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">{project.title}</li>
            </ol>
          </nav>
          <div className="grid-12 mt-8 gap-y-8">
            <div className="col-span-4 lg:col-span-8">
              <p className="meta reveal text-accent">{project.category}</p>
              <h1 id="cs-title" className="h-display reveal-mask mt-4">{project.title}</h1>
              <p className="lede reveal mt-6">{project.summary}</p>
            </div>
          </div>
          <dl className="reveal hairline-grid mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {project.client && (
              <div className="p-5"><dt className="meta">Client</dt><dd className="mt-2">{project.client}</dd></div>
            )}
            <div className="p-5"><dt className="meta">Role</dt><dd className="mt-2">{project.role}</dd></div>
            <div className="p-5"><dt className="meta">Timeline</dt><dd className="mt-2">{project.year}</dd></div>
            <div className="p-5"><dt className="meta">Category</dt><dd className="mt-2">{project.category}</dd></div>
          </dl>
        </header>

        <div className="shell mt-10 lg:mt-14">
          <div className="reveal-frame">
            <ProjectSplit project={project} qrVersion={version} eager className="aspect-[4/3] w-full md:aspect-[16/9]" />
          </div>
          {project.visual.kind === "qr" && (
            <div className="mt-5">
              <QrControls version={version} onNext={() => setVersion((version + 1) % qrVersions.length)} />
            </div>
          )}
        </div>

        <div className="shell mt-16 lg:mt-24">
          <Row label="Overview">
            <p className="text-xl leading-relaxed text-fg">{cs.overview}</p>
          </Row>
          <Row label="The problem">
            <p className="text-lg leading-relaxed text-muted">{cs.problem}</p>
          </Row>
          <Row label="Objectives">
            <ul className="ticks text-lg">{cs.objectives.map((x) => <li key={x}>{x}</li>)}</ul>
          </Row>
          <Row label="My role">
            <p className="mb-5 font-display text-lg">{project.role}</p>
            <ul className="ticks">{cs.responsibilities.map((x) => <li key={x}>{x}</li>)}</ul>
          </Row>
          <Row label="Approach">
            <ol className="grid gap-6">
              {cs.approach.map((x, n) => (
                <li key={x} className="grid grid-cols-[2.5rem_1fr] gap-2 text-lg leading-relaxed text-muted">
                  <span className="font-display text-sm leading-[1.9rem] text-accent">0{n + 1}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ol>
          </Row>
          <Row label="Technology">
            <ul className="flex flex-wrap gap-2">{project.stack.map((t) => <li key={t} className="chip text-fg">{t}</li>)}</ul>
          </Row>
          <Row label="Key features">
            <ul className="hairline-grid sm:grid-cols-2">
              {cs.features.map((f) => (
                <li key={f.title} className="p-5">
                  <h3 className="font-display text-lg font-medium">{f.title}</h3>
                  <p className="mt-1 text-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </Row>
          {cs.outcomes.length > 0 && (
            <Row label="Outcomes">
              <ul className="ticks text-lg">{cs.outcomes.map((x) => <li key={x}>{x}</li>)}</ul>
            </Row>
          )}
          {(project.links.live || project.links.github) && (
            <Row label="Links">
              <div className="flex flex-wrap gap-3">
                {project.links.live && (
                  <a className="btn btn-ghost" href={project.links.live} target="_blank" rel="noopener noreferrer">
                    <Globe size={18} aria-hidden="true" /> Visit the live site
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {project.links.github && (
                  <a className="btn btn-ghost" href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Github size={18} aria-hidden="true" /> View the code on GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </Row>
          )}
          {cs.disclosure && (
            <Row label="A note on scope">
              <p className="text-muted">{cs.disclosure}</p>
            </Row>
          )}
        </div>
      </article>

      <aside aria-label="Next steps" className="shell mt-8">
        <div className="reveal grid-12 items-center gap-y-6 rounded-lg border border-line bg-surface p-6 lg:p-10">
          <div className="col-span-4 lg:col-span-8">
            <p className="h-card">Building something similar?</p>
            <p className="mt-2 text-muted">Tell me about it. I'll reply with questions and the simplest way to approach it.</p>
          </div>
          <div className="col-span-4 lg:col-span-4 lg:justify-self-end">
            <Link to={{ pathname: "/", search: `?type=${project.enquiry}`, hash: "#contact" }} className="btn btn-primary" data-magnetic>
              Discuss a similar project <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <Link
          to={`/work/${next.slug}`}
          className="arrow-host group mt-16 flex items-center justify-between gap-6 border-t border-line py-10 lg:mt-24"
        >
          <span>
            <span className="meta block">Next project</span>
            <span className="mt-2 block font-display text-[clamp(1.6rem,1.2rem+2vw,2.8rem)] font-medium tracking-[-0.03em] transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </span>
          <span className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-line transition-colors group-hover:border-accent group-hover:text-accent">
            <ArrowRight size={20} aria-hidden="true" />
          </span>
        </Link>
      </aside>
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  if (!getProject(slug)) return <NotFound />;
  // Keyed so local state (QR demo, animations) resets between case studies.
  return <Study key={slug} slug={slug!} />;
}
