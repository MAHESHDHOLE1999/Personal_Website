import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { contact } from "@/data/portfolio";
import Split from "./Split";
import CodePortrait from "./CodePortrait";

gsap.registerPlugin(useGSAP);

const Lines = () => (
  <>
    {["Mahesh", "Dhole,", "front", "to back."].map((l) => (
      <span className="line" key={l}><span>{l}</span> </span>
    ))}
  </>
);
const lede = "Full stack developer in Maharashtra, India. I build web apps from the first screen to the database.";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".split-front .line > span", { yPercent: 125, duration: 1.3, stagger: 0.09 }, 0.4)
          .from(".split-back .line > span", { yPercent: 125, duration: 1.3, stagger: 0.09 }, 0.4)
          .from(".hero-lede, .hero-actions", { y: 26, autoAlpha: 0, duration: 0.9 }, 1);
      });
    },
    { scope: root },
  );

  return (
    <section id="home" className="hero" ref={root} aria-label="Introduction">
      <Split
        label="Compare the photo and code versions of the portrait"
        className="hero-split"
        // Rest the line through the middle of the face wherever the layout has put it.
        rest={(el) => {
          const box = el.getBoundingClientRect();
          const b = el.querySelector(".split-front .portrait")!.getBoundingClientRect();
          return ((b.left - box.left + b.width * 0.45) / box.width) * 100;
        }}
        front={
          <div className="hero-layer">
            <img
              className="portrait"
              src="/images/cutout-900.webp"
              srcSet="/images/cutout-560.webp 560w, /images/cutout-900.webp 900w"
              sizes="(min-width: 900px) 48vw, 92vw"
              width={900}
              height={1168}
              alt="Mahesh Dhole"
              draggable={false}
              {...{ fetchpriority: "high" }}
            />
            <div className="hero-copy">
              <h1><Lines /></h1>
              <p className="hero-lede">{lede}</p>
            </div>
          </div>
        }
        back={
          <div className="hero-layer" aria-hidden="true">
            <CodePortrait />
            <div className="hero-copy">
              <p className="h1"><Lines /></p>
              <p className="hero-lede">{lede}</p>
            </div>
          </div>
        }
      />
      <div className="hero-actions">
        <a className="button" href="#work">See my work</a>
        <a className="button" href={contact.cv} download="Mahesh_Dhole_CV.pdf">Download CV</a>
      </div>
    </section>
  );
}
