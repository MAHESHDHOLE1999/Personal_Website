export const contact = {
  email: "dholemahesh199@gmail.com",
  phone: "+91 91685 20943",
  phoneHref: "tel:+919168520943",
  linkedin: "https://www.linkedin.com/in/mahesh-dhole-bb5997244",
  cv: "/lovable-uploads/Mahesh_CV1.pdf",
  site: "https://maheshdhole.netlify.app",
};

export const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const projects = [
  {
    id: "qr",
    title: "PDF QR Software",
    period: "March 2025",
    role: "Freelance project",
    summary:
      "Print the QR code once. When the PDF changes, upload the new version and the same code opens it.",
    points: [
      "One code and one link, however often the file changes",
      "Secure uploads, with every file checked and versioned",
      "QR codes to download as PNG, hosted on Hostinger",
    ],
    tech: ["React", "Laravel 10", "PHP 8.3", "Endroid", "MySQL"],
  },
  {
    id: "technogate",
    title: "TechnoGate",
    period: "December 2024 to January 2025",
    role: "Full stack developer",
    summary:
      "An online learning platform for TechnoGate Knowledge Solution, made for phones and desktops. I led its development.",
    points: [
      "Pages that fit every screen, in React and Material UI",
      "Secure login, users and course data, in Laravel and MySQL",
      "Faster loading through tuned APIs and database queries",
    ],
    tech: ["React", "Laravel", "MySQL", "Tailwind CSS", "Material UI"],
  },
  {
    id: "evens",
    title: "E-Vens",
    period: "March to June 2024",
    role: "Team project, InternMeets",
    summary:
      "E-Vens gives old electronics a second life. It manages e-waste from collection to recycling and resale.",
    points: [
      "Core features for tracking e-waste in real time",
      "Reusable React components and forms secured with JWT",
      "Dashboards built with the design and backend teams",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
  },
] as const;

export const jobs = [
  {
    title: "Software Developer",
    company: "Spinovix Software",
    place: "Nagpur",
    period: "Apr 2025 – Present",
    from: 13,
    to: null,
    points: [
      "Launched 3+ client projects and improved their performance by 30–40%.",
      "Mentored 15+ interns: set their tasks, reviewed their code and raised delivery quality.",
      "Designed backend modules that cut feature delivery time by 20%.",
      "Gathered requirements and planned sprints with other teams.",
    ],
  },
  {
    title: "Software Developer",
    company: "UNIFINS IT Hub",
    place: "Nagpur",
    period: "Nov 2024 – Apr 2025",
    from: 8,
    to: 13,
    points: [
      "Cut load time by 35% by improving APIs and SQL queries.",
      "Led development of the TechnoGate learning platform, with Agile planning.",
      "Built client products and internal tools in React and Laravel.",
      "Added secure login and access control with Laravel Sanctum.",
    ],
  },
  {
    title: "Assistant Co-ordinator",
    company: "Technogate Knowledge Solution",
    place: "Hinganghat",
    period: "Aug 2024 – Nov 2024",
    from: 5,
    to: 8,
    points: [
      "Taught programming and technical subjects.",
      "Planned institute activities and coordinated the teams behind them.",
      "Created marketing plans to increase admissions.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "InternMeets Edu. Tech",
    place: "Nagpur",
    period: "Mar 2024 – Jun 2024",
    from: 0,
    to: 4,
    points: [
      "Built core features for E-Vens, including real-time tracking.",
      "Created reusable React components and mobile-friendly forms secured with JWT.",
      "Worked with design and backend teams on dashboards and APIs.",
    ],
  },
];

/** What runs behind each project, from the screen down. */
export const systems = {
  qr: [
    { tech: "React", does: "The screen for uploading a PDF" },
    { tech: "Laravel 10 + Endroid", does: "Keeps the link and makes its QR code" },
    { tech: "MySQL", does: "Keeps track of the current file" },
  ],
  technogate: [
    { tech: "React + Tailwind + Material UI", does: "Pages that fit every screen" },
    { tech: "Laravel", does: "Login, users and course data" },
    { tech: "MySQL", does: "Queries tuned to load faster" },
  ],
  evens: [
    { tech: "React", does: "Reusable components and forms" },
    { tech: "Node.js + Express", does: "Tracks collection and recycling" },
    { tech: "MongoDB", does: "Stores users and reports" },
  ],
};

export const layers = [
  { name: "Interface", tech: ["React", "JavaScript", "Tailwind CSS", "Material UI"] },
  { name: "Server", tech: ["Laravel", "PHP", "Node.js", "Express"] },
  { name: "Data", tech: ["MySQL", "MongoDB"] },
];

export const otherSkills = [
  ["I also use", "HTML, CSS, Redux, Framer Motion, Three.js, Python, SQL"],
  ["Tools", "Git, GitHub, Postman, VS Code, CI/CD"],
  ["Hosting", "Netlify, Vercel, Hostinger"],
  ["How I work", "Agile, Scrum, code reviews, mentoring, SEO"],
];
