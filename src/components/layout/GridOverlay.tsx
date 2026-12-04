import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MQ } from "@/lib/motion";

gsap.registerPlugin(useGSAP);

/**
 * The faint 12-column grid behind the page (4 columns on small screens). Decorative only.
 * On first load its lines draw down from the top, outward from the centre, once.
 */
export default function GridOverlay() {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MQ.motion, () => {
        gsap.from("span", {
          scaleY: 0,
          transformOrigin: "50% 0%",
          duration: 1.8,
          ease: "expo.inOut",
          stagger: { each: 0.05, from: "center" },
          clearProps: "transform",
        });
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid-overlay" aria-hidden="true">
      <div>
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
    </div>
  );
}
