export interface MenuGroup {
  heading?: string;
  items: string[];
}

export interface PrimaryMenuItem {
  label: string;
  groups?: MenuGroup[];
  callout?: string;
}

export const primaryMenu: PrimaryMenuItem[] = [
  { label: "Home" },
  {
    label: "Services",
    groups: [
      { heading: "AI & Intelligent Solutions", items: [
        "Artificial Intelligence Development", "Generative AI Development", "AI Agent Development",
        "RAG Development", "AI Chatbot Development", "LLM Integration", "AI Workflow Automation",
      ] },
      { heading: "Web & Software Development", items: [
        "Custom Software Development", "Web Application Development", "Enterprise Software Development",
        "SaaS Product Development", "API Development & Integration", "Legacy Application Modernization",
      ] },
      { heading: "Mobile Development", items: [
        "Android App Development", "iOS App Development", "Cross-Platform Development",
        "Flutter Development", "React Native Development",
      ] },
      { heading: "Cloud & Engineering", items: [
        "Cloud Solutions", "AWS Development", "DevOps & CI/CD", "Docker & Kubernetes",
        "Database Architecture", "Software Testing & QA",
      ] },
    ],
    callout: "Discuss Your Project",
  },
  {
    label: "Solutions",
    groups: [{ items: [
      "AI-Powered Business Solutions", "Enterprise Application Solutions", "SaaS Product Solutions",
      "Business Process Automation", "Custom CRM & ERP Solutions", "Digital Transformation",
      "AI-Powered Customer Support",
    ] }],
  },
  {
    label: "Industries",
    groups: [{ items: [
      "Healthcare & Telemedicine", "Banking & FinTech", "Education & E-Learning", "E-Commerce & Retail",
      "Real Estate & Property", "HRMS & Workforce Management", "Media & Entertainment", "Business & Enterprise",
    ] }],
  },
  { label: "Portfolio" }, { label: "Technologies" }, { label: "About Us" }, { label: "Blog" }, { label: "Contact Us" },
];
