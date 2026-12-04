import type { Project } from "@/data/projects";
import Split from "@/components/ui/Split";
import UiSketch from "@/components/ui/UiSketch";
import SystemLayers from "./SystemLayers";
import { QrVisual } from "./QrDemo";
import { cn } from "@/lib/utils";

type Props = {
  project: Project;
  /** Current document version for the QR demo. */
  qrVersion?: number;
  className?: string;
  eager?: boolean;
};

function Front({ project, qrVersion = 0, eager }: Props) {
  const v = project.visual;
  if (v.kind === "qr") return <QrVisual version={qrVersion} />;
  if (v.kind === "illustration") return <UiSketch variant={v.variant} />;
  return (
    <img
      className="absolute inset-0 h-full w-full object-cover"
      style={{ objectPosition: v.position ?? "center" }}
      src={v.src}
      width={v.width}
      height={v.height}
      alt={v.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}

/** A project's interface on the front layer and its system on the back, with a draggable divider. */
export default function ProjectSplit({ project, qrVersion = 0, className, eager }: Props) {
  const override = project.visual.kind === "qr" ? { MySQL: `Version ${qrVersion + 1} is the current file` } : undefined;
  return (
    <figure>
      {/* className sizes the frame (e.g. an aspect ratio); the caption sits below it. */}
      <div className={cn("project-frame relative", className)}>
        <Split
          label={`Compare the interface and the system behind ${project.title}`}
          className="absolute inset-0 overflow-hidden rounded-lg border border-line"
          rest={46}
          front={<Front project={project} qrVersion={qrVersion} eager={eager} />}
          back={<SystemLayers system={project.system} override={override} />}
        />
      </div>
      {project.visual.kind === "illustration" && (
        <figcaption className="mt-3 text-xs text-muted">{project.visual.note}</figcaption>
      )}
    </figure>
  );
}
