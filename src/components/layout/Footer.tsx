import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { nav, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="shell grid-12 gap-y-10 py-14">
        <div className="col-span-4 lg:col-span-5">
          <p className="font-display text-xl font-semibold uppercase tracking-[0.08em]">Mahesh Dhole</p>
          <p className="mt-2 text-muted">{site.positioning}</p>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <span className="dot" aria-hidden="true" /> {site.availability}
          </p>
        </div>
        <nav aria-label="Footer" className="col-span-2 lg:col-span-3 lg:col-start-7">
          <p className="meta mb-4">Sitemap</p>
          <ul className="grid">
            {nav.map(({ id, label }) => (
              <li key={id}>
                <Link to={`/#${id}`} className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-fg">{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="col-span-2 lg:col-span-3">
          <p className="meta mb-4">Elsewhere</p>
          <ul className="grid">
            <li><a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-fg">LinkedIn</a></li>
            <li><a href={site.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-fg">GitHub</a></li>
            {site.email && <li><a href={`mailto:${site.email}`} className="inline-flex min-h-10 items-center text-muted transition-colors hover:text-fg">Email</a></li>}
          </ul>
        </div>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-muted">
        <p>© {new Date().getFullYear()} Mahesh Dhole. All rights reserved.</p>
        <Link to="/#home" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-fg">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
