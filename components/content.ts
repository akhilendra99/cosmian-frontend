export const navigation = [
  ["Home", "home"], ["About", "about"], ["Services", "services"],
  ["Industries", "industries"], ["Portfolio", "portfolio"], ["Contact", "contact-section"],
] as const;

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  capabilities: string[];
}

export const services: Service[] = [
  { id: "ai-solutions", title: "AI Solutions", icon: "ai-brain",
    description: "Build intelligent systems that connect business data, language models, and automation to create smarter digital experiences.",
    capabilities: ["Generative AI", "AI agents and multi-agent systems", "Retrieval-augmented generation (RAG)", "LLM integration", "AI chatbots and virtual assistants", "AI workflow automation", "Document intelligence", "Machine learning and predictive analytics"] },
  { id: "product-engineering", title: "Product Engineering", icon: "layers",
    description: "Transform ideas into scalable software products built around real business needs.",
    capabilities: ["Custom software development", "SaaS product development", "Enterprise applications", "MVP development", "API development and integrations", "CRM and ERP solutions", "Legacy application modernization"] },
  { id: "web-mobile", title: "Web & Mobile Development", icon: "mobile",
    description: "Build responsive, high-performance web and mobile applications that deliver exceptional user experiences.",
    capabilities: ["Web application development", "React and Next.js development", "Enterprise web platforms", "Android applications", "iOS applications", "Flutter development", "React Native development"] },
  { id: "cloud-devops", title: "Cloud & DevOps", icon: "cloud",
    description: "Build reliable cloud infrastructure and automated delivery pipelines for modern applications.",
    capabilities: ["Cloud architecture", "AWS, Azure, and Google Cloud", "Docker and Kubernetes", "CI/CD automation", "Infrastructure management", "Monitoring and deployment"] },
];

export const marqueeItems = ["AI Development","Product Engineering","Web & Mobile Apps","Generative AI","Cloud & DevOps"];

export const principles = [
  ["Start with the people", "We work with your team to see where everyday tasks slow down and decide what to fix first."],
  ["Design the system", "We map how your apps, data and cloud services fit together, including where AI can save real effort."],
  ["Build together", "We put working software in your hands early so your feedback shapes the next release."],
];

export const aiCapabilities = [
  ["Generative AI","Create intelligent experiences using modern language models."],
  ["AI Agents","Build AI systems that interact with tools and execute business workflows."],
  ["RAG Systems","Connect AI with business knowledge, documents, and trusted data sources."],
  ["AI Automation","Reduce repetitive work through intelligent, connected workflows."],
];

export const industries = [
  { title:"Healthcare & Telemedicine", description:"Digital healthcare platforms, patient experiences, and connected medical workflows.", visual:"telemedicine-dashboard-concept.png", alt:"Illustrative telemedicine dashboard" },
  { title:"FinTech & Banking", description:"Secure financial applications, payment integrations, and business platforms.", nodes:["Account","Payment","Settlement"], icons:["database","shield-check","workflow"] },
  { title:"E-Commerce & Retail", description:"Digital commerce experiences, management systems, and scalable platforms.", nodes:["Catalogue","Basket","Fulfilment"], icons:["layers","mobile","workflow"] },
  { title:"Education", description:"Learning platforms, digital classrooms, and education management solutions.", nodes:["Classroom","Learning","Progress"], icons:["globe","layers","database"] },
  { title:"Real Estate", description:"Property platforms, listing management, and digital business workflows.", nodes:["Property","Listing","Enquiry"], icons:["layers","globe","mail"] },
  { title:"Enterprise & Business Operations", description:"Business applications, HRMS, management systems, and process automation.", visual:"enterprise-dashboard-concept.png", alt:"Illustrative enterprise operations interface" },
];

export const projects = [
  {title:"AIMS2Health", shortTitle:"AIMS2Health", tags:["Appointments","Video visits","Payments"], category:"Healthcare / Telemedicine", image:"telemedicine-dashboard-concept.png",
    description:"Patients can register family members, book appointments and join video consultations. Doctors manage their schedules in the same platform.",
    features:["Patient registration and authentication","Email and phone OTP verification","Family member management","Patient consent workflow","Appointment scheduling","Razorpay payment integration","Doctor scheduling","Zoom meeting integration","Administrative management workflows"],
    technology:"React, Node.js, Express.js, MySQL, Razorpay, Zoom."},
  {title:"HRMS Web & Mobile Application", shortTitle:"HRMS", tags:["Attendance","Leave","Payroll"], category:"HR Technology", image:"hrms-dashboard-concept.png",
    description:"Employees can check attendance and request leave on mobile. HR teams can review staffing, employee records and payroll on the web."},
  {title:"Enterprise Management Platform", shortTitle:"Enterprise", tags:["Workflows","Permissions","Reporting"], category:"Enterprise Software", image:"enterprise-dashboard-concept.png",
    description:"A shared dashboard brings business modules, approval workflows and access controls together so teams can see which tasks need attention."},
];

export const differentiators = [
  ["Business-First Thinking","Technology decisions aligned with your business goals, users, and long-term vision."],
  ["Engineering That Scales","Reliable architecture and modern engineering practices built for future growth."],
  ["Partnership Beyond Delivery","Transparent collaboration and continuous support throughout the product journey."],
];
