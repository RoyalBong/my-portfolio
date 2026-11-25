import type { ExperienceItem, SkillSection, SocialLink } from "@/types";

export const SITE = {
  name: "Shayan Dutta",
  role: "Cloud & AI Engineer",
  tagline: "Cloud - AWS - Spec Driven Development",
  location: "India",
  email: "hello@shayandutta.dev",
  github: "https://github.com/RoyalBong",
  description:
    "Cloud & AI Engineer building production RAG and GenAI systems on AWS. Hands-on with Bedrock, FastAPI, Next.js and infrastructure-as-code.",
  url: "https://royalbong.github.io/my-portfolio",
};

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "experience", label: "Journey", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

/** Stable array identity so the observer hook can depend on it directly. */
export const NAV_IDS: string[] = NAV_LINKS.map((l) => l.id);

export const SKILL_SECTIONS: SkillSection[] = [
  {
    title: "Cloud & AI",
    items: [
      "AWS (EC2 Graviton, S3, DynamoDB, IAM, Bedrock, Textract, Route 53)",
      "Amazon Bedrock (Nova, Titan Embeddings)",
      "RAG Systems & Multi-tenant Architecture",
      "Spec-Driven Development",
    ],
  },
  {
    title: "Backend & Full-stack",
    items: ["Next.js (App Router)", "Python + FastAPI", "Java + Spring Boot", "Microservices"],
  },
  {
    title: "DevOps & Automation",
    items: ["Docker", "Jenkins + GitHub Actions", "CI/CD Pipelines", "Linux", "IaC concepts"],
  },
  {
    title: "Tools",
    items: ["Git", "SQL / MySQL", "Nginx"],
  },
  {
    title: "Certifications",
    items: ["Introduction to Cybersecurity – Cisco Networking Academy (2023)"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "cloud-ai-engineer",
    role: "Cloud AI Engineer (Contract)",
    org: "Firmbrain.AI · Independent Client Engagement – Production Deployed",
    period: "Apr 2026 – Sep 2026",
    summary:
      "Architected a multi-tenant RAG-powered Document QA platform for a financial advisory client using Spec-Driven Development.",
    bullets: [
      "Designed and deployed production AWS infrastructure (EC2 Graviton, S3, DynamoDB, IAM, Bedrock) with least-privilege policies.",
      "Integrated Amazon Bedrock (Nova + Titan Embeddings) with tenant-isolated data access across S3 and DynamoDB.",
      "Conducted knowledge-transfer sessions and documented the RAG pipeline for operational handover.",
    ],
    tags: ["AWS", "Bedrock", "RAG", "Spec-Driven Development", "FastAPI", "Next.js"],
  },
  {
    id: "technical-support-engineer",
    role: "Technical Support Engineer",
    org: "Wipro Technologies, Kolkata",
    period: "Dec 2025 – Mar 2026",
    summary: "Managed business-critical technical workflows under strict enterprise SLAs.",
    bullets: [
      "Led cross-functional Root Cause Analysis (RCA) and published standard operating guides to reduce recursive tickets.",
    ],
    tags: ["Enterprise Support", "RCA", "SLAs", "OS & Network"],
  },
  {
    id: "software-engineer",
    role: "Software Engineer",
    org: "Capgemini, Pune",
    period: "Oct 2024 – Dec 2024",
    summary: "Built enterprise microservice backend using Java Spring Boot + optimized MySQL.",
    bullets: [
      "Implemented API contract validations and multi-stage Jenkins CI/CD pipelines with Docker image delivery.",
    ],
    tags: ["Java", "Spring Boot", "Microservices", "Jenkins", "Docker", "CI/CD"],
  },
  {
    id: "btech",
    role: "Bachelor of Technology – Computer Science",
    org: "Maulana Abul Kalam Azad University of Technology, Kolkata",
    period: "2020 – 2023",
    summary: "",
    bullets: [],
    tags: [],
  },
  {
    id: "diploma",
    role: "Diploma – Computer Science & Technology",
    org: "West Bengal State Council for Technical Education, Kolkata",
    period: "2017 – 2020",
    summary: "",
    bullets: [],
    tags: [],
  },
];

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/RoyalBong", handle: "@RoyalBong" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", handle: "Shayan Dutta" },
  { label: "Email", href: "mailto:shayandutta97@gmail.com", handle: "shayandutta97@gmail.com" },
];

export const ABOUT_TEXT =
  "Cloud & AI Engineer with hands-on experience building production RAG and GenAI systems on AWS — from EC2 Graviton hosting and Bedrock inference to FastAPI backends and least-privilege IAM. Open to full-time Cloud / AI Engineer or Platform Engineer roles focused on production GenAI systems.";

/** The Focus / Ops / Currently cards beside the About copy. */
export const ABOUT_FACTS = [
  { label: "Focus", value: "Cloud - AWS - Spec Driven Development - GenAI" },
  { label: "Ops", value: "AWS EC2 - S3 - DynamoDB - IAM - Bedrock - FastAPI - Next.js - Linux" },
  { label: "Currently", value: "Open to full-time Cloud / AI Engineer roles" },
];


