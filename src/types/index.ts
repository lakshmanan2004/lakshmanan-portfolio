import type { LucideIcon } from "lucide-react";

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface Profile {
  name: string;
  initials: string;
  title: string;
  headline: string;
  intro: string;
  location: string;
  availability: { open: boolean; label: string };
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  /** Path to a PDF in /public, e.g. "/resume.pdf". Leave empty until you add one. */
  resumeUrl: string;
  /** Optional path to a profile photo in /public, e.g. "/profile.jpg". */
  photo: string;
  /** Optional Formspree/Netlify-style endpoint. If empty the form opens the visitor's mail client. */
  formEndpoint: string;
}

export interface Highlight {
  value: string;
  label: string;
  icon: "briefcase" | "users" | "activity" | "graduation";
}

export interface About {
  summary: string[];
  interests: string[];
  expertise: string[];
  currently: string;
  languages: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  items: string[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  tech: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  tech: string[];
  github: string;
  live: string;
  /** Optional screenshot path in /public. A designed placeholder is shown otherwise. */
  image: string;
  year: string;
  role: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  location: string;
  details: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId: string;
  url: string;
  description: string;
}
