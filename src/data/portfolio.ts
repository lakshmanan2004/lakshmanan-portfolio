import {
  Braces,
  Cloud,
  Database,
  LayoutTemplate,
  Sparkles,
  Terminal,
} from "lucide-react";
import type {
  About,
  Certification,
  Education,
  Experience,
  Highlight,
  NavItem,
  Profile,
  Project,
  SkillCategory,
} from "../types";

export const showPlaceholderNotice = false;

export const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export const profile: Profile = {
  name: "Lakshmanan G",
  initials: "LG",
  title: "Software Developer",
  headline: "Building software that makes a difference.",
  intro:
    "Software Developer with a B.Tech in Artificial Intelligence and Data Science and one year of experience building full-stack web applications using React, JavaScript, Node.js, Express, and MongoDB. I develop real-time productivity dashboards, AI-powered document search solutions using local language models, and cross-platform mobile applications with Flutter.",
  location: "Chennai, India",
  availability: { open: true, label: "Available to build" },
  email: "lakshmanangd242004@gmail.com",
  phone: "+91 70941 54914",
  linkedin: "https://www.linkedin.com/in/lakshmanan-g-5699ba301/",
  github: "https://github.com/lakshmanan2004",
  resumeUrl: "/Lakshmanan_G_Resume_OnePage.pdf",
  photo: "/Lakshmanan_img.jpg",
  formEndpoint: "",
};

export const highlights: Highlight[] = [
  { value: "01+", label: "year professional experience", icon: "briefcase" },
  { value: "20", label: "active DevTrack users", icon: "users" },
  { value: "332", label: "automated tests across app + API", icon: "activity" },
  { value: "8.3", label: "CGPA / 10 in AI & Data Science", icon: "graduation" },
];

export const about: About = {
  summary: [
    "I build full-stack web, mobile, and AI-powered products that turn complex workflows into clear and dependable experiences.",
    "My work spans real-time developer productivity dashboards, AI-powered document search using local language models, and cross-platform mobile applications with Flutter. I focus on clean product flows, practical architecture, and software that creates meaningful impact.",
  ],
  interests: ["Full-stack product development", "AI-powered applications", "Cross-platform mobile development"],
  expertise: [
    "React, JavaScript, Node.js, Express, and MongoDB",
    "Real-time dashboards and productivity tools",
    "AI-powered document search and local language models",
    "Flutter mobile application development",
  ],
  currently: "Building reliable full-stack applications and exploring practical AI solutions that improve everyday workflows.",
  languages: ["Tamil", "Hindi", "English"],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "The languages I use to shape product logic and data flows.",
    icon: Braces,
    items: ["JavaScript ES6+", "TypeScript", "Python", "SQL", "Dart"],
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Development",
    description: "Client and service foundations for responsive, connected products.",
    icon: LayoutTemplate,
    items: ["React", "Node.js", "Express", "FastAPI", "Flask", "Flutter", "REST APIs", "Socket.IO"],
  },
  {
    id: "data",
    title: "Data & Storage",
    description: "Persistence, file workflows, and operational data services.",
    icon: Database,
    items: ["MongoDB Atlas", "MySQL", "Firebase", "Supabase", "Vercel Blob"],
  },
  {
    id: "ai",
    title: "AI & Search",
    description: "Applied AI systems that make information easier to find and use.",
    icon: Sparkles,
    items: ["Llama", "Ollama", "RAG", "Vector Search", "Tesseract OCR"],
  },
  {
    id: "tools",
    title: "Tools & Testing",
    description: "The tooling and testing practices behind reliable delivery.",
    icon: Terminal,
    items: ["Redis", "BullMQ", "node-cron", "Git", "GitHub", "Automated Tests"],
  },
  {
    id: "cloud",
    title: "Delivery & Operations",
    description: "Queues, scheduled workflows, and deployment-aware product thinking.",
    icon: Cloud,
    items: ["Role-based access", "File uploads", "Scheduled jobs", "API integration"],
  },
];

export const experience: Experience[] = [
  {
    company: "Vianasoft Pvt. Ltd.",
    role: "Assistant Developer",
    period: "Mar 2026 - Present",
    location: "Chennai, India",
    type: "Full-time",
    summary: "Building and shipping full-stack applications under SIMATS across web, mobile, and AI-enabled workflows.",
    responsibilities: [
      "Developed three applications in the first year, including DevTrack, a live platform with 20 active users.",
      "Built React dashboards with Socket.IO so team leads could review work logs in real time.",
      "Configured access for four roles and used node-cron to flag missed logs and batch submissions.",
    ],
    achievements: ["Delivered a live developer activity platform used by 20 active users."],
    tech: ["React", "Socket.IO", "Node.js", "MongoDB", "node-cron"],
  },
  {
    company: "Vianasoft Pvt. Ltd.",
    role: "Developer Intern",
    period: "Sep 2025 - Mar 2026",
    location: "Chennai, India",
    type: "Internship",
    summary: "Worked across full-stack product development and contributed to applications shipped by the team.",
    responsibilities: ["Contributed to product development across client, API, and data workflows."],
    achievements: ["Built a foundation across full-stack application delivery before moving into the Assistant Developer role."],
    tech: ["React", "Node.js", "Flutter"],
  },
];

export const projects: Project[] = [
  {
    id: "devtrack",
    title: "DevTrack",
    category: "Web",
    summary: "A live work-log platform that helps team leads review submissions, track weighted project progress, and generate weekly reports.",
    problem: "Team leads needed a shared, real-time view of developer activity and project progress.",
    solution: "Built a role-aware work-log workflow with live React dashboards, review actions, feedback, weighted modules, and scheduled reporting.",
    architecture: "React and TypeScript client, Node.js and Express API, MongoDB persistence, Socket.IO for live updates, and scheduled node-cron workflows.",
    features: [
      "Real-time React dashboards powered by Socket.IO",
      "Four-role access model with focused permissions",
      "Gemini summaries for submitted work logs",
      "Multer and Vercel Blob file upload workflow",
    ],
    tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/lakshmanan2004/DevTrackWeb",
    live: "",
    image: "",
    year: "2026",
    role: "Assistant Developer",
  },
  {
    id: "momcare",
    title: "MomCare AI",
    category: "Mobile",
    summary: "A cross-platform app with family sharing, contextual AI assistance, baby development dashboards, appointments, and reminders.",
    problem: "Maternal health information and family support needed to work together without losing control over personal records.",
    solution: "Created a Flutter experience that combines pregnancy and postpartum context with permission-aware sharing and practical daily care flows.",
    architecture: "Flutter client connected to FastAPI services, Firebase and Supabase data layers, with an LLM assistant grounded in the user's context.",
    features: [
      "Permission-aware family account sharing",
      "Pregnancy and postpartum context for the AI assistant",
      "Baby development and appointment dashboards",
      "Push notifications for reminders and care routines",
    ],
    tech: ["Flutter", "FastAPI", "Firebase", "Supabase", "LLM"],
    github: "https://github.com/lakshmanan2004/MomCareAI",
    live: "",
    image: "",
    year: "2026",
    role: "Assistant Developer",
  },
  {
    id: "documind",
    title: "DocuMind",
    category: "AI",
    summary: "An AI workflow that turns scans into searchable records, validates extracted fields, and answers questions with source citations.",
    problem: "Important information was trapped in scans and needed a reviewable path from OCR to trustworthy answers.",
    solution: "Combined OCR, extraction templates, validation, and retrieval-augmented generation into a workflow where reviewers can inspect low-confidence values against the original file.",
    architecture: "React interface with an API-backed processing pipeline using Llama, Tesseract OCR, BullMQ, Redis, and organization-isolated records.",
    features: [
      "OCR and Llama-powered field and table extraction",
      "GSTIN, totals, duplicate, and confidence checks",
      "Local RAG assistant with source document and page citations",
      "JWT authentication and role-based access control",
    ],
    tech: ["React", "Llama", "RAG", "BullMQ", "Redis", "Tesseract OCR"],
    github: "https://github.com/lakshmanan2004/DocuMindAI",
    live: "",
    image: "",
    year: "2026",
    role: "Developer",
  },
  {
    id: "skin-first",
    title: "Skin First",
    category: "Mobile",
    summary: "A Flutter app with a Flask REST API for authentication, user profiles, settings, and favorites.",
    problem: "A focused mobile product needed a dependable account and preference foundation.",
    solution: "Implemented the core mobile flows and connected them to a Flask REST API for authentication, profiles, settings, and favorites.",
    architecture: "Flutter client backed by a Flask REST API with focused account and preference endpoints.",
    features: ["Authentication and profile flows", "Settings and favorites management", "Flutter client backed by a Flask REST API"],
    tech: ["Flutter", "Flask", "REST API"],
    github: "",
    live: "",
    image: "",
    year: "2025",
    role: "Developer Intern",
  },
];

export const education: Education[] = [
  {
    institution: "Saveetha University",
    degree: "B.Tech in Artificial Intelligence and Data Science",
    period: "2022 - 2026",
    location: "Chennai, India",
    details: "CGPA: 8.3 / 10",
  },
  {
    institution: "Ebenezer Marcus Matriculation and Higher Secondary School",
    degree: "HSC Second Year - Tamil Nadu State Board",
    period: "2021 - 2022",
    location: "Chennai, India",
    details: "Percentage: 77",
  },
  {
    institution: "Ebenezer Marcus Matriculation and Higher Secondary School",
    degree: "SSLC - Tamil Nadu State Board",
    period: "2019 - 2020",
    location: "Chennai, India",
    details: "Percentage: 80",
  },
];

export const certifications: Certification[] = [
  {
    name: "AI Database SQL Certified Associate",
    issuer: "Oracle",
    year: "Aug 2026",
    credentialId: "Not supplied",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=BCAA1EDED1F34CE04F0DF17965FB0AB8198D498C9CEBA53181ECDF998D76429A",
    description: "Oracle credential preview. Open the original Oracle page to verify the badge.",
  },
  {
    name: "Fundamentals of AI",
    issuer: "Microsoft",
    year: "Aug 2024",
    credentialId: "Not supplied",
    url: "https://learn.microsoft.com/en-us/users/LakshmananG-3058/achievements/7PRJHVDZ?ref=https%3a%2f%2fwww.linkedin.com%2f",
    description: "Microsoft credential preview. Open the original Microsoft page to verify the achievement.",
  },
  {
    name: "Fundamentals of Machine Learning",
    issuer: "Microsoft",
    year: "Aug 2024",
    credentialId: "Not supplied",
    url: "https://learn.microsoft.com/api/achievements/share/en-us/LakshmananG-3058/W7HQL2EN?sharingId=C21301CEDCF6545A",
    description: "Microsoft credential preview. Open the original Microsoft page to verify the achievement.",
  },
  {
    name: "HTML, CSS, and JavaScript Fundamentals",
    issuer: "IBM",
    year: "Nov 2026",
    credentialId: "Not supplied",
    url: "https://www.credly.com/badges/0606106d-0c89-41e7-a870-c4faee748e97/linked_in?t=tow33o",
    description: "IBM credential preview. Open the original Credly page to verify the badge.",
  },
];

export const isPlaceholder = (value: string) => /\[[^\]]+\]/.test(value);
