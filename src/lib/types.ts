export interface SkillCategory {
  title: string;
  icon: string;
  items: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  stack: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  score: string;
  period?: string;
}

export interface UsesCategory {
  category: string;
  items: { name: string; description: string; badge?: string }[];
}

export interface ProfileData {
  name: string;
  heroWord: string;
  brand: string;
  role: string;
  roles: string[];
  tagline: string;
  bio: string;
  extendedBio: string;
  location: string;
  email: string;
  phone: string;
  whatsappUrl: string;
  availability: boolean;
  availableText: string;
  githubUrl: string;
  linkedinUrl: string;
  instagramUrl: string;
  leetcodeUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  yearsExp: string;
  projectsCount: string;
  clientsCount: string;
  skills: SkillCategory[];
  services: ServiceItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  hobbies: string[];
  uses: UsesCategory[];
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  content: string;
  category: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  gradient: string;
  featured: boolean;
  views: number;
  likes: number;
  status: string;
  createdAt: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  readTime: string;
  published: boolean;
  views: number;
  likes: number;
  createdAt: string;
  updatedAt: string;
}

export interface GuestbookEntry {
  id: number;
  name: string;
  role: string;
  mood: string;
  message: string;
  createdAt: string;
}

export interface ContactMessage {
  id: number;
  name: string;
  email: string;
  subject: string;
  budget: string;
  message: string;
  status: "unread" | "read" | "replied";
  createdAt: string;
}
