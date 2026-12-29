import { Briefcase, GraduationCap, Home, LayoutGrid, Mail, Cpu, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { SectionId } from "../../types";

export const navIcons: Record<SectionId, LucideIcon> = {
  home: Home,
  about: User,
  skills: Cpu,
  experience: Briefcase,
  projects: LayoutGrid,
  education: GraduationCap,
  contact: Mail,
};
