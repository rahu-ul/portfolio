// ─── Portfolio Data Types ────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  features: string[];
  github: string;
  live: string;
  category: ProjectCategory;
  featured: boolean;
  color: string;
}

export type ProjectCategory = 'all' | 'fullstack' | 'frontend' | 'backend' | 'java' | 'ai';

export interface Skill {
  name: string;
  icon: string;
  level: number; // 0–100
  color: string;
}

export interface SkillCategory {
  label: string;
  icon: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  type: 'internship' | 'job' | 'freelance';
  description: string[];
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  grade: string;
  description: string;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export type Theme = 'dark' | 'light';
