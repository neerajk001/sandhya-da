export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  businessObjective: string;
  dataset: string;
  tools: string[];
  cleaningProcess: string;
  eda: string;
  visualizations: string[];
  keyInsights: string[];
  businessImpact: string;
  recommendations: string[];
  conclusion: string;
  githubUrl?: string;
  liveUrl?: string;
  thumbnail: string;
  color: string;
}

export interface Skill {
  name: string;
  category: "languages" | "tools" | "concepts";
  icon: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  label: string;
}
