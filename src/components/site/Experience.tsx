import type { CSSProperties } from "react";
import { jobs } from "@/data/portfolio";

// The bars are drawn to scale: months counted from March 2024.
const now = new Date();
const total = Math.max(26, (now.getFullYear() - 2024) * 12 + now.getMonth() - 1);
const years = Array.from({ length: Math.ceil((total - 10) / 12) }, (_, i) => ({ year: 2025 + i, at: 10 + i * 12 }));
const pct = (m: number) => `${(m / total) * 100}%`;

export default function Experience() {
  return (
    <section id="experience" className="section experience" aria-labelledby="exp-title">
      <div className="wrap">
        <h2 id="exp-title" className="rise">Experience, by the numbers</h2>
        <dl className="results">
          <div className="rise"><dt>better performance across client projects</dt><dd>30–40%</dd></div>
          <div className="rise"><dt>interns mentored</dt><dd>15+</dd></div>
          <div className="rise"><dt>less time to deliver features</dt><dd>20%</dd></div>
        </dl>
        <div className="jobs">
          <div className="axis" aria-hidden="true">
            <span style={{ left: 0 }}>2024</span>
            {years.map((y) => <span key={y.year} style={{ left: pct(y.at) }}>{y.year}</span>)}
          </div>
          {jobs.map((j, i) => (
            <details name="jobs" key={j.company} open={i === 0}>
              <summary>
                <span className="job-company">{j.company}</span>
                <span className="job-title">{j.title}, {j.place}</span>
                <span className="job-period">{j.period}</span>
                <span className="job-mark" aria-hidden="true" />
                <span
                  className="job-bar"
                  aria-hidden="true"
                  style={{ "--from": pct(j.from), "--len": pct((j.to ?? total) - j.from) } as CSSProperties}
                />
              </summary>
              <ul className="points">{j.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
