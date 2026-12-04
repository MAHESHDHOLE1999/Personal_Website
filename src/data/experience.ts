export type Job = {
  company: string;
  title: string;
  context?: string;
  place?: string;
  /** Shown as written. Leave null when the period isn't confirmed: nothing is published then. */
  period: string | null;
  current?: boolean;
  points: string[];
};

export const jobs: Job[] = [
  {
    company: "KG Tech",
    title: "Software Developer",
    context: "Full-time engagement on Snapitee FZE LLC projects",
    period: "Present",
    current: true,
    points: [
      "Frontend development for e-commerce products, including contributions to the Snapitee Buyer Portal.",
      "Next.js and React interfaces, with English and Arabic multilingual UI.",
      "Navigation, widget, typography and component enhancements.",
      "Responsive improvements for tablet and mobile, plus frontend optimisation and interface refinements.",
      "Collaboration with the wider team on e-commerce portal development.",
    ],
  },
  {
    company: "Spinovix Software",
    title: "Software Developer",
    place: "Nagpur",
    // PLACEHOLDER: started Apr 2025; the end date isn't confirmed yet, so no period is published.
    period: null,
    points: [
      "Worked on client projects across the frontend and backend.",
      "Designed backend modules for client applications.",
      "Mentored interns: set their tasks and reviewed their code.",
      "Gathered requirements and planned sprints with other teams.",
    ],
  },
  {
    company: "UNIFINS IT Hub",
    title: "Software Developer",
    place: "Nagpur",
    period: "Nov 2024 – Apr 2025",
    points: [
      "Led development of the TechnoGate learning platform, with Agile planning.",
      "Built client products and internal tools in React and Laravel.",
      "Tuned APIs and SQL queries for faster loading.",
      "Added secure login and access control with Laravel Sanctum.",
    ],
  },
  {
    company: "Technogate Knowledge Solution",
    title: "Assistant Co-ordinator",
    place: "Hinganghat",
    period: "Aug 2024 – Nov 2024",
    points: [
      "Taught programming and technical subjects.",
      "Planned institute activities and coordinated the teams behind them.",
    ],
  },
  {
    company: "InternMeets Edu. Tech",
    title: "Full Stack Developer Intern",
    place: "Nagpur",
    period: "Mar 2024 – Jun 2024",
    points: [
      "Built core features for E-Vens, an e-waste management platform.",
      "Created reusable React components and mobile-friendly forms secured with JWT.",
      "Worked with design and backend teams on dashboards and APIs.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Computer Applications",
    years: "2022 – 2024",
    school: "Datta Meghe Institute of Higher Education and Research, Wardha",
    note: "CGPA 8.4 / 10",
  },
  {
    degree: "BSc Computer Science",
    years: "2019 – 2022",
    school: "New Arts, Commerce and Science College, Wardha",
  },
];

export const publication = {
  title: "Leveraging Artificial Intelligence and Transfer Learning in Medical Imaging",
  venue: "IEEE · HISET 2024, Karad, India",
  detail: "First author, with Dr. Chitra Dhawale. Pages 414–417.",
  url: "https://doi.org/10.1109/HISET61796.2024.00120",
};

export const spokenLanguages = "English, Hindi, Marathi (native)";
