/**
 * Site-wide facts. Everything here is published, so only verified information belongs in it.
 * Values set to `null` are placeholders that keep the matching UI hidden until the real value exists.
 */

export type Portrait = { src: string; srcSet?: string; width: number; height: number; alt: string };

export const site = {
  name: "Mahesh Dhole",
  role: "Full-Stack Developer",
  positioning: "Full-Stack Developer · Digital Solutions Partner",
  url: "https://maheshdhole.netlify.app",
  description:
    "Mahesh Dhole is a full-stack developer building web applications, e-commerce platforms and business systems with React, Next.js, Node.js and Laravel. Open to freelance and remote work.",
  current: {
    title: "Software Developer",
    org: "KG Tech",
    context: "Working on Snapitee FZE LLC projects",
  },
  availability: "Available for freelance projects",
  markets: ["UAE", "UK", "USA", "Canada", "Australia"],
  links: {
    github: "https://github.com/MAHESHDHOLE1999",
    linkedin: "https://www.linkedin.com/in/mahesh-dhole-bb5997244/",
  },

  // PLACEHOLDER: professional email address not supplied yet. Keep null: the personal address must not be published.
  email: null as string | null,
  // PLACEHOLDER: meeting booking link (e.g. Cal.com or Calendly) not supplied yet.
  bookingUrl: null as string | null,
  // PLACEHOLDER: approved portrait not supplied yet. When set, the hero switches to the photo / code split portrait
  // and the About card shows the photo. Example:
  // { src: "/images/portrait-900.webp", srcSet: "/images/portrait-560.webp 560w, /images/portrait-900.webp 900w", width: 900, height: 1168, alt: "Mahesh Dhole" }
  portrait: null as Portrait | null,
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const process = [
  {
    step: "01",
    title: "Discover",
    text: "Understand the business, its users, the requirements and what success looks like before any code is written.",
  },
  {
    step: "02",
    title: "Plan & Design",
    text: "Agree the scope, structure, user experience and technical direction, so there are no surprises later.",
  },
  {
    step: "03",
    title: "Build & Refine",
    text: "Develop in reviewable steps, test as I go and keep you updated with clear, regular communication.",
  },
  {
    step: "04",
    title: "Launch & Support",
    text: "Deploy, check everything works in production and provide the ongoing support we agree on.",
  },
];

/** Only genuine, attributable testimonials belong here. The section stays hidden while this is empty. */
export type Testimonial = { quote: string; name: string; role: string; company?: string };
export const testimonials: Testimonial[] = [];
