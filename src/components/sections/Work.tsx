import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github } from "lucide-react";
import { otherBuilds, projects, type Project } from "@/data/projects";
import SectionHeading from "@/components/layout/SectionHeading";
import ProjectSplit from "@/components/projects/ProjectSplit";
import { QrControls } from "@/components/projects/QrDemo";
import { qrVersions } from "@/components/projects/qrVersions";

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

function Meta({ project }: { project: Project }) {
  return (
    <p className="meta flex flex-wrap gap-x-3 gap-y-1">
      <span className="text-accent">{project.category}</span>
      <span aria-hidden="true">·</span>
      <span>{project.year}</span>
    </p>
  );
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technology">
      {items.map((t) => (
        <li key={t} className="chip">{t}</li>
      ))}
    </ul>
  );
}

function CaseLink({ project }: { project: Project }) {
  return (
    // The link's hit area covers the whole text block of the card (one tab stop, one destination).
    <Link
      to={`/work/${project.slug}`}
      className="link-arrow after:absolute after:inset-0 after:content-['']"
      data-cursor="View project"
    >
      Read case study <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only">: {project.title}</span>
    </Link>
  );
}

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  return (
    <article aria-labelledby={`p-${project.slug}`} className="project relative grid-12 items-center gap-y-8 py-14 lg:py-20">
      <span className="rule absolute inset-x-0 top-0 h-px bg-line" aria-hidden="true" />
      <div className={index % 2 ? "col-span-4 lg:order-2 lg:col-span-5 lg:col-start-8" : "col-span-4 lg:col-span-5"}>
        <div className="reveal relative">
          <Meta project={project} />
          <h3 id={`p-${project.slug}`} className="mt-4 font-display text-[clamp(1.9rem,1.3rem+2vw,3rem)] font-medium leading-[1.05] tracking-[-0.03em]">
            {project.title}
          </h3>
          {project.client && <p className="mt-2 text-sm text-muted">Client: {project.client}</p>}
          <p className="mt-5 text-lg leading-relaxed text-muted">{project.summary}</p>
          <p className="mt-5 text-sm">
            <span className="text-muted">Role · </span>
            {project.role}
          </p>
          <div className="mt-6">
            <Stack items={project.stack.slice(0, 6)} />
          </div>
          <div className="mt-8">
            <CaseLink project={project} />
          </div>
        </div>
      </div>
      <div className={index % 2 ? "reveal-frame col-span-4 lg:order-1 lg:col-span-7" : "reveal-frame col-span-4 lg:col-span-7 lg:col-start-6"}>
        <ProjectSplit project={project} className="aspect-[4/3] w-full" />
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [version, setVersion] = useState(0);
  const isQr = project.visual.kind === "qr";
  return (
    <article aria-labelledby={`p-${project.slug}`} className="project flex flex-col">
      <ProjectSplit project={project} qrVersion={version} className="aspect-[4/3] w-full" />
      <div className="relative mt-6 flex flex-1 flex-col">
        <Meta project={project} />
        <h3 id={`p-${project.slug}`} className="h-card mt-3">{project.title}</h3>
        <p className="mt-3 text-muted">{project.summary}</p>
        {isQr && (
          <div className="relative z-10 mt-5">
            <QrControls version={version} onNext={() => setVersion((version + 1) % qrVersions.length)} />
          </div>
        )}
        <div className="mt-auto pt-6">
          <CaseLink project={project} />
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative border-t border-line pt-20 md:pt-28 lg:pt-36">
      <div className="shell">
        <SectionHeading
          index="03"
          label="Selected work"
          id="work-title"
          title="Real products, explained in depth."
          intro="Each project shows the interface and, behind it, the system that runs it. Drag the divider on any project to look inside."
        />

        <div className="mt-14 lg:mt-20">
          {featured.map((p, i) => (
            <FeaturedProject key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="border-t border-line pt-14 lg:pt-20">
          <h3 className="eyebrow reveal mb-10">More projects</h3>
          <div data-stagger className="grid gap-x-6 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-line py-10 lg:mt-24">
          <h3 className="eyebrow reveal mb-6">Also built</h3>
          <ul data-stagger className="grid gap-4">
            {otherBuilds.map((b) => (
              <li key={b.title} className="grid gap-3 lg:grid-cols-12 lg:items-baseline lg:gap-6">
                <p className="font-display text-lg font-medium lg:col-span-3">{b.title}</p>
                <p className="text-muted lg:col-span-6">{b.text}</p>
                <div className="flex items-center gap-4 lg:col-span-3 lg:justify-end">
                  <span className="text-sm text-muted">{b.stack.join(" · ")}</span>
                  <a className="link-arrow py-2 text-sm" href={b.github} target="_blank" rel="noopener noreferrer">
                    <Github size={14} aria-hidden="true" /> Code
                    <span className="sr-only">for {b.title} on GitHub (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
