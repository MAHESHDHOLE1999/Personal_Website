import { useMemo } from "react";
import qrcode from "qrcode-generator";
import { site } from "@/data/site";

import { qrVersions } from "./qrVersions";

/** The QR code stays the same while the document behind it changes: the whole point of the project. */
export function QrVisual({ version }: { version: number }) {
  const { path, size } = useMemo(() => {
    const qr = qrcode(0, "M");
    qr.addData(site.url);
    qr.make();
    const n = qr.getModuleCount();
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { path: d, size: n };
  }, []);
  const doc = qrVersions[version];
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-[6%] bg-bg p-[6%] [container-type:size]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(245_245_240/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(245_245_240/0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
      <svg
        className="relative w-[34%] max-w-[220px] rounded-xl bg-fg p-1"
        viewBox={`-3 -3 ${size + 6} ${size + 6}`}
        role="img"
        aria-label="QR code that opens this website"
      >
        <path d={path} fill="#090B0A" shapeRendering="crispEdges" />
      </svg>
      <div
        key={version}
        className="relative flex aspect-[0.74] w-[24%] min-w-[96px] max-w-[160px] animate-[doc_0.6s_cubic-bezier(0.16,1,0.3,1)] flex-col gap-2 rounded-md border border-line bg-raised p-3"
      >
        <b className="font-display text-[clamp(10px,3cqw,14px)] font-medium leading-tight">{doc.title}</b>
        {doc.lines.map((w, i) => (
          <i key={i} className="h-1.5 rounded-full bg-[#2f372f]" style={{ width: `${w}%` }} />
        ))}
        <span className="mt-auto font-display text-[clamp(9px,2.6cqw,12px)] text-accent">Version {version + 1}</span>
      </div>
    </div>
  );
}

export function QrControls({ version, onNext }: { version: number; onNext: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <button className="btn btn-ghost min-h-11 px-5 text-sm" type="button" onClick={onNext}>
        Replace the PDF
      </button>
      <p className="text-sm text-muted" aria-live="polite">
        {version === 0 ? "Try it. The QR code won't change." : `Version ${version + 1} is live. Same code, same link.`}
      </p>
    </div>
  );
}
