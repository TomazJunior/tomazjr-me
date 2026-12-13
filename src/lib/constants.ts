export const siteConfig = {
  name: "Tomaz Junior",
  title: "Senior Software Engineer II",
  company: "HubSpot",
  description:
    "Senior Software Engineer at HubSpot. Building web applications with React, TypeScript, and Node.js.",
  links: {
    github: "https://github.com/TomazJunior",
    linkedin: "https://www.linkedin.com/in/tomaz-junior/",
  },
};

export interface Project {
  id: string;
  title: string;
  tagline: string;
  role: string;
  description: string;
  url: string;
  tags: string[];
  image?: string;
  featured?: boolean;
}

// Newest first. Screenshots live in public/images/projects (1200x750).
export const projects: Project[] = [
  {
    id: "momentrecap",
    title: "Moment Recap",
    tagline: "Guest clips in, a recap video out, the same night",
    role: "Own product. Solo build: product, design, code and infra",
    description:
      "Guests scan one QR code and upload video from the browser, with no app and no account. When the event ends, the clips are cut automatically into a vertical recap ready for Reels, TikTok or the group chat, with an editor for the final touches.",
    url: "https://www.momentrecap.com",
    tags: ["React", "TypeScript", "Node.js", "MongoDB", "Redis", "FFmpeg", "LLMs", "AWS", "Stripe"],
    image: "/images/projects/momentrecap.webp",
    featured: true,
  },
  {
    id: "linkprofile",
    title: "LinkProfile.co",
    tagline: "Digital business cards and bio links",
    role: "Own product. Solo build: product, design, code and infra",
    description:
      "One page for your contact details, work and important links, shared in person by QR code or online by link. Built for creators and professionals, with analytics and paid plans.",
    url: "https://linkprofile.co",
    tags: ["React", "TypeScript", "Material UI", "Node.js", "MongoDB", "Redis", "Stripe"],
    image: "/images/projects/linkprofile.webp",
  },
  {
    id: "anotajuridico",
    title: "Anota Jurídico",
    tagline: "A digital vade mecum for Brazilian legal practice",
    role: "Own product. Solo build: product, design, code and infra",
    description:
      "Lawyers and law students read the legislation, highlight what matters and keep notes and documents next to each article. Search and an AI copilot bring it all back when the work resumes.",
    url: "https://www.anotajuridico.com.br",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "LLMs", "Embeddings", "AWS"],
    image: "/images/projects/anotajuridico.webp",
  },
  {
    id: "sweetduo",
    title: "SweetDuo.ie",
    tagline: "Storefront for a custom cookie bakery in Ireland",
    role: "Client site: design and development",
    description:
      "Website for Sweet Duo, with a product gallery, quote requests and an order flow, in a fast, responsive design.",
    url: "https://sweetduo.ie",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/images/projects/sweetduo.webp",
  },
];

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export const experiences: Experience[] = [
  {
    id: "hubspot-2",
    company: "HubSpot",
    title: "Senior Software Engineer II",
    location: "Dublin, Ireland",
    startDate: "Jan 2022",
    endDate: "Present",
  },
  {
    id: "hubspot-1",
    company: "HubSpot",
    title: "Senior Software Engineer I",
    location: "Dublin, Ireland",
    startDate: "Dec 2019",
    endDate: "Jan 2022",
  },
  {
    id: "accenture",
    company: "Accenture",
    title: "Senior Software Engineer",
    location: "Dublin, Ireland",
    startDate: "Aug 2017",
    endDate: "Nov 2019",
    description:
      "Full Stack development with Microservice/Serverless architecture using Node and AWS Lambda. Angular 4+ frontend applications.",
  },
  {
    id: "distantjob",
    company: "DistantJob",
    title: "Software Developer",
    location: "Remote",
    startDate: "Aug 2015",
    endDate: "Aug 2017",
    description:
      "Web development with NodeJS backend, AngularJS frontend, and MySQL/MongoDB/Redis databases.",
  },
  {
    id: "instituto-atlantico",
    company: "Instituto Atlântico",
    title: "Software Developer",
    location: "Fortaleza, Brazil",
    startDate: "May 2014",
    endDate: "Jul 2015",
    description:
      "HP R&D Team. Front-end with KnockoutJS, back-end with Java/Spring, desktop development with VSTO.",
  },
  {
    id: "fortes",
    company: "Fortes Informática",
    title: "Software Developer",
    location: "Fortaleza, Brazil",
    startDate: "Aug 2010",
    endDate: "May 2014",
    description:
      "ERP development with Delphi and C# (ASP.NET MVC). Transport management and sales quotation systems.",
  },
  {
    id: "proteus",
    company: "Proteus Consultoria",
    title: "Software Developer",
    location: "Fortaleza, Brazil",
    startDate: "Jul 2006",
    endDate: "Aug 2010",
    description:
      "Security asset management applications using C#, VB.NET, and SQL Server.",
  },
  {
    id: "rr-sistemas",
    company: "RR Sistemas",
    title: "Software Developer",
    location: "Fortaleza, Brazil",
    startDate: "Mar 2004",
    endDate: "Jul 2006",
    description:
      "Financial ERP development with VB.NET and C#. Windows and web-based solutions.",
  },
];

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
}

export const education: Education[] = [
  {
    id: "tus",
    school: "Technological University of the Shannon",
    degree: "Master's Degree",
    field: "Software Design with Artificial Intelligence",
    startYear: "2023",
    endYear: "2024",
  },
  {
    id: "fa7",
    school: "Faculdade 7 de Setembro",
    degree: "Specialization",
    field: "Mobile Devices & Computer Science",
    startYear: "2012",
    endYear: "2014",
  },
  {
    id: "fic-systems",
    school: "FIC - Faculdade Integrada do Ceará",
    degree: "Bachelor's Degree",
    field: "System Analysis",
    startYear: "2007",
    endYear: "2011",
  },
  {
    id: "fic-accounting",
    school: "FIC - Faculdade Integrada do Ceará",
    degree: "Technical Degree",
    field: "Accounting",
    startYear: "2002",
    endYear: "2006",
  },
];

export interface SkillCategory {
  name: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "AI Engineering",
    skills: [
      "LLM Integration (Claude, OpenAI, Gemini)",
      "AI Agents & Tool Use",
      "Model Context Protocol (MCP)",
      "RAG",
      "Prompt & Context Engineering",
      "Structured Outputs",
      "Multimodal (Vision, Image & Video)",
      "Content Moderation (AWS Rekognition)",
      "LLM Cost & Usage Tracking",
    ],
  },
  {
    name: "AI-Assisted Development",
    skills: [
      "Claude Code",
      "Agentic Coding Workflows",
      "Custom Subagents & Skills",
      "AI Code Review",
      "Spec-Driven Development",
    ],
  },
  {
    name: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML/CSS", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Java", "Spring", "REST APIs", "GraphQL"],
  },
  {
    name: "Database & Messaging",
    skills: ["DynamoDB", "MongoDB", "Redis", "MySQL", "PostgreSQL", "Kafka"],
  },
  {
    name: "Cloud & DevOps",
    skills: ["AWS (Lambda, S3, DynamoDB, SQS, SNS, API Gateway, CloudWatch, IAM)", "Serverless", "Docker", "CI/CD"],
  },
  {
    name: "Testing",
    skills: ["Cypress", "Jest", "Mocha", "Cucumber", "Jasmine"],
  },
];

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
}

// Only list certifications that are still valid.
export const certifications: Certification[] = [];

export const navItems = [
  { name: "home.tsx", path: "/" },
  { name: "experience.tsx", path: "/experience" },
  { name: "education.tsx", path: "/education" },
  { name: "skills.tsx", path: "/skills" },
  { name: "projects.tsx", path: "/projects" },
  { name: "contact.tsx", path: "/contact" },
];
