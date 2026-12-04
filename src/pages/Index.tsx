import { useRef } from "react";
import { site } from "@/data/site";
import { usePageMeta } from "@/hooks/usePageMeta";
import { useReveal } from "@/hooks/useReveal";
import Hero from "@/components/sections/Hero";
import TechStrip from "@/components/sections/TechStrip";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Work from "@/components/sections/Work";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Index() {
  const root = useRef<HTMLDivElement>(null);
  usePageMeta({
    title: "Mahesh Dhole | Full-Stack Developer & Digital Solutions Partner",
    description: site.description,
    path: "/",
  });
  useReveal(root);

  return (
    <div ref={root}>
      <Hero />
      <TechStrip />
      <About />
      <Services />
      <Work />
      <Skills />
      <Experience />
      <Process />
      <Testimonials />
      <Contact />
    </div>
  );
}
