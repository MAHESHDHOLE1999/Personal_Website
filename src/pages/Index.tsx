import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Work from "@/components/site/Work";
import Experience from "@/components/site/Experience";
import Stack from "@/components/site/Stack";
import About from "@/components/site/About";
import Contact from "@/components/site/Contact";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Index = () => {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".rise").forEach((el) => {
          gsap.from(el, { y: 48, opacity: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
        gsap.utils.toArray<HTMLElement>(".job-bar").forEach((el) => {
          gsap.fromTo(el, { "--grow": 0 }, { "--grow": 1, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
        });
        gsap.fromTo(
          ".statement .w",
          { opacity: 0.2 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".statement", start: "top 85%", end: "center 45%", scrub: true } },
        );
      });
    },
    { scope: root },
  );

  // Opening a job or a form error changes the page height, so trigger positions need re-measuring.
  useGSAP(() => {
    let wait = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(wait);
      wait = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(root.current!);
    return () => {
      clearTimeout(wait);
      ro.disconnect();
    };
  });

  return (
    <div className="site" ref={root}>
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <About />
        <Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>© {new Date().getFullYear()} Mahesh Dhole</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
};

export default Index;
