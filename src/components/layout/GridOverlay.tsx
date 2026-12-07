import type { CSSProperties } from "react";

/**
 * The faint 12-column grid behind the page (4 columns on small screens). Decorative only.
 * On first load its lines draw down from the top, outward from the centre, once (CSS: "Grid draw" in index.css).
 */
export default function GridOverlay() {
  return (
    <div className="grid-overlay" aria-hidden="true">
      <div>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} style={{ "--g": Math.floor(Math.abs(i - 5.5)) } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}
