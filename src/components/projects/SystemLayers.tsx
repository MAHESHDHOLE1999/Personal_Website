import type { Project } from "@/data/projects";

/** The back layer of a project split: what runs behind the screen, from the interface down. */
export default function SystemLayers({ system, override }: { system: Project["system"]; override?: Record<string, string> }) {
  return (
    <div className="sys absolute inset-0 flex items-center bg-surface p-[6%] pb-16 [container-type:size]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(245_245_240/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(245_245_240/0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <ol className="sys-list relative grid w-full max-w-[26rem] gap-[clamp(12px,5cqh,36px)]">
        {system.map((s, i) => (
          <li
            key={s.tech}
            className="sys-item relative grid gap-1 rounded-md border border-line bg-bg px-4 py-3 before:absolute before:bottom-full before:left-6 before:h-[clamp(12px,5cqh,36px)] before:border-l before:border-dashed before:border-accent/60 first:before:hidden"
          >
            <span className="sys-label font-display text-[0.7rem] uppercase tracking-[0.14em] text-muted">Layer {i + 1}</span>
            <strong className="font-display font-medium text-accent">{s.tech}</strong>
            <span className="sys-does text-sm text-muted">{override?.[s.tech] ?? s.does}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
