import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  id: string;
  intro?: ReactNode;
  className?: string;
};

/** Numbered eyebrow, section title and optional intro, laid on the 12-column grid. */
export default function SectionHeading({ index, label, title, id, intro, className }: Props) {
  return (
    <div className={cn("grid-12 gap-y-6", className)}>
      <p className="eyebrow reveal col-span-4 self-start lg:col-span-3 lg:pt-4">
        <b>{index}</b> <span aria-hidden="true">/</span> {label}
      </p>
      <div className="col-span-4 lg:col-span-9">
        <h2 id={id} className="h-section reveal-mask max-w-[18ch]">{title}</h2>
        {intro && <div className="lede reveal mt-6">{intro}</div>}
      </div>
    </div>
  );
}
