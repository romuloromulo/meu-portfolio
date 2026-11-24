export type SkillCategory =
  | "Backend & APIs"
  | "Databases & Cache"
  | "Frontend & Mobile"
  | "Testing & Quality"
  | "DevOps & Ferramentas";

export interface Skill {
  id: number;
  name: string;
  category: SkillCategory;
  iconKey: string;
  highlight?: boolean;
  context?: string; // Ex: "Redis para caching e baixa latência no Grupo Equatorial"
}

export interface ProjectHeader {
  title: string;
  publishDate: string;
  tags: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle?: string;
  category: "Web App" | "Mobile App" | "Totem Interativo" | "SaaS";
  img: string;
  description: string;
  linkSite?: string | null;
  linkGit?: string | null;
  technologies: string[];
  featured?: boolean;
  inProduction?: boolean;
  underMaintenance?: boolean;
  maintenanceReason?: string;
  metrics?: string;
  challenges?: string[];
  ProjectHeader?: ProjectHeader;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

