/**
 * Case studies. Each fact here was checked against the project's source code, its repository history,
 * or information supplied by Mahesh. Nothing is estimated: there are no invented metrics or outcomes.
 */

export type Visual =
  | { kind: "screenshot"; src: string; width: number; height: number; alt: string; position?: string }
  /** A designed, neutral composition used where real screens are confidential or unavailable. */
  | { kind: "illustration"; variant: "storefront" | "dashboard"; note: string }
  /** The interactive QR demo from the PDF QR Software project. */
  | { kind: "qr" };

export type Project = {
  slug: string;
  title: string;
  client?: string;
  category: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  /** What runs behind the screen, from the interface down. Shown on the back layer of the split view. */
  system: { tech: string; does: string }[];
  featured: boolean;
  visual: Visual;
  /** The contact form's project type to preselect from "Discuss a similar project". */
  enquiry: string;
  links: { live?: string; github?: string };
  caseStudy: {
    overview: string;
    problem: string;
    objectives: string[];
    responsibilities: string[];
    approach: string[];
    features: { title: string; text: string }[];
    /** Verified outcomes only. Leave empty when none are confirmed: the section is then hidden. */
    outcomes: string[];
    disclosure?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "snapitee-buyer-portal",
    title: "Snapitee Buyer Portal",
    client: "Snapitee FZE LLC",
    category: "E-commerce · Buyer portal",
    year: "Ongoing",
    role: "Software Developer, KG Tech",
    summary:
      "Frontend contributions to the buyer-facing side of an e-commerce platform: a bilingual English and Arabic interface that has to work as well on a phone as on a desktop.",
    // PLACEHOLDER: TypeScript and Tailwind CSS to be added once confirmed for this project.
    stack: ["Next.js", "React", "English / Arabic i18n", "Responsive UI"],
    system: [
      { tech: "Next.js + React", does: "Buyer-facing pages and components" },
      { tech: "English / Arabic", does: "One interface, two languages" },
      { tech: "Responsive layouts", does: "Tablet and mobile refinements" },
    ],
    featured: true,
    visual: {
      kind: "illustration",
      variant: "storefront",
      note: "Illustrative visual. Product screens are confidential and not shown.",
    },
    enquiry: "ecommerce",
    links: {},
    caseStudy: {
      overview:
        "The Snapitee Buyer Portal is the customer-facing side of an e-commerce platform. I contribute to it as a Software Developer at KG Tech, working full-time on Snapitee FZE LLC projects. My work is on the frontend: the parts of the portal that buyers see and use.",
      problem:
        "A buyer portal serving English- and Arabic-speaking customers has to feel equally at home in both languages, carry the brand consistently, and hold together on every screen size buyers use, from desktop to tablet to phone.",
      objectives: [
        "Improve the English and Arabic interfaces",
        "Apply the brand typography consistently across the portal",
        "Refine navigation, footer and login so buyers find their way quickly",
        "Make layouts hold up on tablet and mobile",
      ],
      responsibilities: [
        "English and Arabic multilingual UI improvements",
        "Gotham Bold and Gotham Light typography integration",
        "Navigation and footer enhancements",
        "Login interface improvements",
        "Widget updates",
        "Favicon and icon updates",
        "Responsive improvements for tablet and mobile",
        "Frontend implementation and refinements",
      ],
      approach: [
        "Component-level work inside an existing Next.js and React codebase, delivered alongside the wider product team.",
        "Bilingual by design: the interface serves English and Arabic readers, so changes have to work in both.",
        "Responsive refinements targeted at the tablet and mobile breakpoints buyers rely on.",
      ],
      features: [
        { title: "Multilingual interface", text: "English and Arabic UI improvements across buyer-facing screens." },
        { title: "Brand typography", text: "Gotham Bold and Gotham Light integrated into the interface." },
        { title: "Navigation & footer", text: "Enhancements to how buyers move around the portal." },
        { title: "Login experience", text: "Improvements to the login interface." },
        { title: "Widgets & icons", text: "Widget updates, plus favicon and icon updates." },
        { title: "Tablet & mobile", text: "Responsive improvements for smaller screens." },
      ],
      outcomes: [],
      disclosure:
        "I contribute to specific areas of the Buyer Portal; the platform is built and owned by a wider team. Screens, customer information and business data are confidential, so the visual here is illustrative.",
    },
  },
  {
    slug: "rental-crm",
    title: "Ajay Gadi Bhandar CRM",
    client: "Ajay Gadi Bhandar",
    category: "CRM · Rental management",
    year: "2025 – 2026",
    role: "Full-stack developer, main contributor",
    summary:
      "A bilingual Marathi and English CRM for a rental business, covering customers, inventory, advance bookings, PDF billing and reports in one system.",
    stack: ["React 19", "Vite", "Tailwind CSS", "i18next", "Express 5", "MongoDB", "Mongoose", "JWT", "PDFKit", "jsPDF"],
    system: [
      { tech: "React 19 + Vite", does: "Dashboard, customers, items, bookings, reports" },
      { tech: "Express 5 API", does: "JWT auth, roles, rate limiting" },
      { tech: "MongoDB + Mongoose", does: "Customers, items, bookings, users" },
      { tech: "PDFKit / jsPDF", does: "Bills with Marathi (Devanagari) text" },
    ],
    featured: true,
    visual: {
      kind: "illustration",
      variant: "dashboard",
      note: "Illustrative visual. The client's data is private and not shown.",
    },
    enquiry: "saas",
    links: {},
    caseStudy: {
      overview:
        "A custom CRM for Ajay Gadi Bhandar, a rental business. It brings customers, rental items, advance bookings, billing and reporting into one web application, in Marathi and English. I was the main contributor to the codebase, across both the frontend and the backend.",
      problem:
        "A rental business needs to know at any moment who has which items, for how long, what is booked ahead and what each customer owes. Its staff work in Marathi as well as English, and its bills need to print correctly in both.",
      objectives: [
        "Track customers and the items they have on rent",
        "Check item availability before taking a booking",
        "Calculate rental duration and produce bills",
        "Give the owner a dashboard and reports",
        "Control who can access the system",
      ],
      responsibilities: [
        "Main contributor to the repository, frontend and backend",
        "React interface: dashboard, customers, items, bookings, reports and user management",
        "Express REST API, MongoDB models and access control",
        "Bilingual Marathi / English interface with i18next",
        "PDF bill generation with embedded Devanagari fonts",
        "Authentication, password reset by email OTP, and API hardening",
      ],
      approach: [
        "Each business area (customers, items, bookings, reports, users) has its own model, controller, routes and screen, so the system can grow one area at a time.",
        "Language is part of the data, not only the interface: items carry Marathi names, and bills embed Devanagari fonts so Marathi text prints correctly.",
        "Security basics built in: JWT sessions, admin-only routes for user management, helmet headers and rate limiting.",
      ],
      features: [
        { title: "Customers & checkout", text: "Customer records, rental duration calculation, checkout and customer bills." },
        { title: "Inventory", text: "Items with English and Marathi names, categories, availability status, and bulk rent and return." },
        { title: "Advance bookings", text: "Create, confirm or cancel bookings, with item availability checks." },
        { title: "PDF bills", text: "Bills generated as PDFs, with Marathi text rendered correctly." },
        { title: "Dashboard & reports", text: "Dashboard statistics, plus financial, customer, item and fitter reports." },
        { title: "Users & access", text: "Admin-only user management, JWT login and OTP password reset by email." },
      ],
      outcomes: [],
      disclosure: "The client's data and screens are private, so the visual here is illustrative.",
    },
  },
  {
    slug: "e-vens",
    title: "E-Vens",
    category: "E-waste management platform",
    year: "2024",
    role: "Full-stack developer intern, team project at InternMeets",
    summary:
      "E-Vens gives old electronics a second life. It manages e-waste from collection to recycling and resale.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    system: [
      { tech: "React", does: "Reusable components and forms" },
      { tech: "Node.js + Express", does: "Tracks collection and recycling" },
      { tech: "MongoDB", does: "Stores users and reports" },
    ],
    featured: false,
    visual: {
      kind: "screenshot",
      src: "/images/evens.webp",
      width: 1330,
      height: 650,
      alt: "E-Vens home page: a marketplace for recycled and refurbished electronics",
    },
    enquiry: "ecommerce",
    links: { github: "https://github.com/MAHESHDHOLE1999/EVensProject" },
    caseStudy: {
      overview:
        "E-Vens is an e-waste management platform built as a team project during my internship at InternMeets. It covers the journey of used electronics from collection to recycling and resale.",
      problem:
        "Old electronics often end up as waste even when they could be recycled, repaired or resold. E-Vens set out to give that process one home.",
      objectives: [
        "Let people find used electronics by category",
        "Track e-waste through collection and recycling",
        "Give the team dashboards to manage the flow",
      ],
      responsibilities: [
        "Core features for tracking e-waste in real time",
        "Reusable React components and mobile-friendly forms secured with JWT",
        "Dashboards and APIs, built with the design and backend teams",
      ],
      approach: [
        "A component library of reusable React pieces kept the many category and account screens consistent.",
        "Forms were designed for phones first and secured with JWT.",
      ],
      features: [
        { title: "Category browsing", text: "Laptops, mobile phones, printers, hard drives and desktop computers." },
        { title: "Cart", text: "Add items to a cart." },
        { title: "Accounts", text: "Registration, login and password recovery." },
        { title: "Tracking & dashboards", text: "Real-time e-waste tracking and team dashboards." },
      ],
      outcomes: [],
    },
  },
  {
    slug: "technogate",
    title: "TechnoGate",
    client: "TechnoGate Knowledge Solution",
    category: "Online learning platform",
    year: "Dec 2024 – Jan 2025",
    role: "Led development, at UNIFINS IT Hub",
    summary:
      "An online learning platform for TechnoGate Knowledge Solution, made for phones and desktops. I led its development.",
    stack: ["React", "Material UI", "Tailwind CSS", "Laravel", "MySQL"],
    system: [
      { tech: "React + Tailwind + Material UI", does: "Pages that fit every screen" },
      { tech: "Laravel", does: "Login, users and course data" },
      { tech: "MySQL", does: "Queries tuned to load faster" },
    ],
    featured: false,
    visual: {
      kind: "screenshot",
      src: "/images/technogate.webp",
      width: 1200,
      height: 2420,
      alt: "TechnoGate home page with course listings",
      position: "top",
    },
    enquiry: "web",
    links: {},
    caseStudy: {
      overview:
        "TechnoGate is an online learning platform for TechnoGate Knowledge Solution. I led its development while at UNIFINS IT Hub, working in Agile iterations.",
      problem:
        "The institute needed an online home for its courses that students could use as easily on a phone as on a desktop, with secure accounts.",
      objectives: [
        "Present courses clearly on any screen",
        "Give students secure accounts",
        "Keep pages quick to load",
      ],
      responsibilities: [
        "Led development, with Agile planning",
        "Responsive pages in React, Tailwind CSS and Material UI",
        "Login, users and course data in Laravel and MySQL",
        "Tuned APIs and database queries for faster loading",
      ],
      approach: [
        "React on the frontend with Laravel behind it: a familiar, maintainable split for an institute's team.",
        "Mobile layouts treated as a priority, since many students browse on phones.",
      ],
      features: [
        { title: "Course listings", text: "Courses presented clearly on phones and desktops." },
        { title: "Secure accounts", text: "Login, users and course data in Laravel and MySQL." },
        { title: "Faster loading", text: "Tuned APIs and database queries." },
      ],
      outcomes: [],
    },
  },
  {
    slug: "pdf-qr-software",
    title: "PDF QR Software",
    category: "Document management tool",
    year: "March 2025",
    role: "Freelance project",
    summary:
      "Print the QR code once. When the PDF changes, upload the new version and the same code opens it.",
    stack: ["React", "Laravel 10", "PHP 8.3", "Endroid QR Code", "MySQL"],
    system: [
      { tech: "React", does: "The screen for uploading a PDF" },
      { tech: "Laravel 10 + Endroid", does: "Keeps the link and makes its QR code" },
      { tech: "MySQL", does: "Keeps track of the current file" },
    ],
    featured: false,
    visual: { kind: "qr" },
    enquiry: "web",
    links: {},
    caseStudy: {
      overview:
        "A freelance tool that gives each document one permanent QR code. The file behind the code can be replaced at any time without reprinting anything.",
      problem:
        "Printed QR codes go stale. When a manual or notice is updated, a new code usually means reprinting labels, packaging or signage.",
      objectives: [
        "One permanent QR code and link per document",
        "Replace the file behind it at any time",
        "Keep uploads secure and versioned",
      ],
      responsibilities: [
        "React upload screen, Laravel backend and MySQL storage",
        "Secure uploads, with every file checked and versioned",
        "QR code generation and PNG download",
        "Deployment on Hostinger",
      ],
      approach: [
        "The QR code points at a stable link, not at the file. The link always resolves to the current version.",
        "Every upload is checked and kept as a new version, so the history is never lost.",
      ],
      features: [
        { title: "Permanent codes", text: "One code and one link, however often the file changes." },
        { title: "Versioned uploads", text: "Secure uploads, with every file checked and versioned." },
        { title: "PNG download", text: "QR codes ready to download and print." },
      ],
      outcomes: [],
    },
  },
];

/** Smaller builds, listed without a full case study. */
export const otherBuilds = [
  {
    title: "3D Product Centrifuge",
    text: "An interactive Three.js product tour with GSAP-animated feature highlights and Draco-compressed 3D models.",
    stack: ["React 19", "Three.js", "GSAP"],
    github: "https://github.com/MAHESHDHOLE1999/3DProduct_Centrifuge",
  },
];

export const getProject = (slug: string | undefined) => projects.find((p) => p.slug === slug);
