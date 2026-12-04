export type Service = {
  id: string;
  title: string;
  value: string;
  includes: string[];
};

export const services: Service[] = [
  {
    id: "web",
    title: "Custom Web Development",
    value: "A fast, professional web presence that explains what you do and turns visitors into enquiries.",
    includes: ["Business websites", "Responsive web applications", "Custom frontend experiences"],
  },
  {
    id: "ecommerce",
    title: "E-commerce Development",
    value: "Storefronts and buyer portals that make products easy to find and orders easy to place and manage.",
    includes: ["E-commerce websites", "Buyer portals", "Product catalogues", "Checkout experiences", "Admin management"],
  },
  {
    id: "saas",
    title: "SaaS & Business Applications",
    value: "Software shaped around how your team actually works, replacing spreadsheets and scattered records.",
    includes: ["Custom dashboards", "CRM platforms", "Business management systems", "Role-based interfaces"],
  },
  {
    id: "uiux",
    title: "UI/UX Implementation",
    value: "Designs built faithfully, so the product your users get matches the one your designer intended.",
    includes: ["Figma to React", "Responsive interfaces", "Component systems", "Design consistency"],
  },
  {
    id: "api",
    title: "API & Backend Development",
    value: "Reliable, secure backends that keep data consistent and connect your product to the services it needs.",
    includes: ["REST APIs", "Node.js and Laravel backends", "Authentication", "Database integration"],
  },
  {
    id: "maintenance",
    title: "Website Maintenance",
    value: "Keep an existing product healthy and moving forward without rebuilding it from scratch.",
    includes: ["Bug fixing", "Performance improvements", "Feature enhancements", "Technical support"],
  },
];

/** Options for the contact form's project type field. */
export const projectTypes = [
  ...services.map((s) => ({ id: s.id, label: s.title })),
  { id: "agency", label: "Agency partnership" },
  { id: "remote", label: "Part-time remote role" },
  { id: "other", label: "Something else" },
];

export const budgets = ["Under $2,000", "$2,000 – $5,000", "$5,000 – $10,000", "$10,000+", "Not sure yet"];
