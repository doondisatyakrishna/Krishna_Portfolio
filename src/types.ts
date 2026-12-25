/**
 * Shared Type Definitions for Thirnati Doondi Satya Krishna's Portfolio
 */

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  subtagline?: string;
  binaryMarquee?: string;
  bio: string;
  philosophy?: string;
  education: string;
  institution?: string;
  graduationYear?: string;
  CGPA?: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  kaggle?: string;
  leetcode?: string;
  medium?: string;
  youtube?: string;
  website?: string;
  twitter?: string;
  scholar?: string;
  resumeUrl: string;
  avatar?: string;
  status?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  featured?: boolean;
  github: string | null;
  live: string | null;
  year?: string;
  highlights?: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  date: string;
  description: string;
  technologies?: string[];
  type?: string;
}

export interface SkillsData {
  languages?: string[];
  "machine learning"?: string[];
  "data science"?: string[];
  backend?: string[];
  cloud?: string[];
  tools?: string[];
  [key: string]: string[] | undefined;
}

export interface InterestItem {
  title: string;
  description: string;
  highlightWords?: string[];
  icon?: string;
}

export interface UpdateItem {
  date: string;
  title: string;
  description: string;
  link?: string | null;
  linkText?: string;
}

export interface BlogPost {
  slug?: string;
  id: string;
  title: string;
  date: string;
  file?: string;
  category?: string;
  tags?: string[];
  readTime?: string;
  summary: string;
  featured?: boolean;
  content: string;
}
