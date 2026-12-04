/** The compact strip under the hero. */
export const coreStack = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Laravel",
  "PostgreSQL",
  "MongoDB",
  "MySQL",
  "Tailwind CSS",
  "Figma",
];

export type SkillGroup = { name: string; summary: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    summary: "Interfaces that are fast, accessible and consistent on every screen.",
    items: ["React.js", "Next.js", "JavaScript", "TypeScript", "Tailwind CSS", "Material UI"],
  },
  {
    name: "Backend",
    summary: "APIs and business logic that keep data correct and secure.",
    items: ["Node.js", "Express.js", "REST APIs", "Laravel", "PHP", "JWT authentication"],
  },
  {
    name: "Database",
    summary: "Data models that fit the business, not the other way round.",
    items: ["PostgreSQL", "MongoDB", "Mongoose", "MySQL"],
  },
  {
    name: "Design",
    summary: "Turning designs into working product, faithfully.",
    items: ["Figma", "Responsive design", "UI implementation", "Component systems"],
  },
  {
    name: "Tools & Deployment",
    summary: "Shipping and running software in production.",
    items: ["Git", "GitHub", "Linux VPS", "Nginx", "PM2", "CI/CD", "Netlify"],
  },
];

/** Capabilities demonstrated in the projects on this site. */
export const specialties = [
  { title: "Multilingual interfaces", text: "English and Arabic, English and Marathi, with i18next." },
  { title: "Document generation", text: "PDF bills and invoices, including Devanagari text." },
  { title: "Access control", text: "Role-based permissions and JWT sessions." },
  { title: "Responsive UI", text: "Tablet and mobile layouts treated as first-class." },
];

export type TechNode = { name: string; note: string };

/**
 * The technology map in the Expertise section. Notes describe what each technology does in a stack,
 * not claims about a specific project.
 */
export const techGraph: {
  groups: { name: string; items: TechNode[] }[];
  edges: [string, string][];
} = {
  groups: [
    {
      name: "Frontend",
      items: [
        { name: "React.js", note: "Component interfaces that call the backend through REST APIs." },
        { name: "TypeScript", note: "Types that keep React and Next.js code safe to change." },
        { name: "Next.js", note: "React with routing and server rendering, running on Node.js." },
      ],
    },
    {
      name: "Backend",
      items: [
        { name: "Node.js", note: "The JavaScript runtime under Next.js and Express." },
        { name: "Express.js", note: "REST APIs, authentication and business rules between interface and data." },
      ],
    },
    {
      name: "Database",
      items: [
        { name: "PostgreSQL", note: "Relational data with strict structure and transactions." },
        { name: "MongoDB", note: "Document data, modelled with Mongoose." },
        { name: "MySQL", note: "Relational data for PHP and Node.js applications." },
      ],
    },
  ],
  edges: [
    ["React.js", "TypeScript"],
    ["TypeScript", "Next.js"],
    ["React.js", "Express.js"],
    ["Next.js", "Node.js"],
    ["Node.js", "Express.js"],
    ["Express.js", "PostgreSQL"],
    ["Express.js", "MongoDB"],
    ["Express.js", "MySQL"],
  ],
};
