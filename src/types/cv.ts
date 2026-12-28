export type Lang = 'ar' | 'en';
export type Theme = 'warm' | 'dark' | 'slate';

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface StatItem {
  value: string;
  label: LocalizedText;
  hint?: LocalizedText;
}

export interface ProfileData {
  name: LocalizedText;
  monogram: string;
  title: LocalizedText;
  roleLine: LocalizedText;
  year: string;
  availability: LocalizedText;
  tagline: LocalizedText;
  location: LocalizedText;
  languages: LocalizedText;
  engagementSummary: LocalizedText;
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsappUrl: string;
  resumePdf: string;
  heroMeta: Array<{
    label: LocalizedText;
    value: LocalizedText;
    ltr?: boolean;
  }>;
  stats: StatItem[];
  about: {
    paragraphs: LocalizedText[];
    focusAreas: LocalizedText[];
  };
  capabilities: Array<{
    title: LocalizedText;
    description: LocalizedText;
    bullets: LocalizedText[];
  }>;
  processSteps: Array<{
    step: string;
    title: LocalizedText;
    description: LocalizedText;
  }>;
  engagementScope: LocalizedText;
}

export interface SkillPillar {
  id: string;
  num: string;
  icon: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: string[];
}

export interface SkillsData {
  pillars: SkillPillar[];
  coreTags: string[];
  dataScienceExposure: string[];
  languagesList: Array<{
    name: LocalizedText;
    level: LocalizedText;
  }>;
}

export type ProjectCategory =
  | 'all'
  | 'fullstack'
  | 'mobile'
  | 'backend'
  | 'audit'
  | 'design';

export interface ProjectGalleryItem {
  src: string;
  caption: LocalizedText;
}

export interface ProjectItem {
  id: string;
  num: string;
  category: Exclude<ProjectCategory, 'all'>;
  featured: boolean;
  typeBadge: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  cover: string;
  gallery?: ProjectGalleryItem[];
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: Array<LocalizedText>;
  impact: LocalizedText;
  stack: string[];
  year: string;
  liveUrl?: string;
  repoUrl?: string;
  metrics?: Array<{
    label: LocalizedText;
    value: string;
  }>;
}

export interface ExperienceItem {
  id: string;
  role: LocalizedText;
  org: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
}

export interface EducationItem {
  degree: LocalizedText;
  institution: LocalizedText;
  status: LocalizedText;
  details: LocalizedText;
}

export interface ExperienceData {
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: Array<{
    title: LocalizedText;
    issuer: LocalizedText;
    year: string;
  }>;
}

export interface ServiceItem {
  id: string;
  num: string;
  icon: string;
  title: LocalizedText;
  description: LocalizedText;
  deliverables: LocalizedText[];
  typicalScope: LocalizedText;
}

export interface PlatformItem {
  id: string;
  name: string;
  nameAr: string;
  status: 'active' | 'ready' | 'building';
  badge: LocalizedText;
  summary: LocalizedText;
  url: string;
  accent: string;
}
