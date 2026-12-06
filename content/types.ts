/** Every translatable field has an English and an Indonesian version. */
export type Localized = { en: string; id: string };

export type Role = "group" | "individual";

export interface EducationItem {
  school: string;
  degree: Localized;
  period: Localized;
  note?: Localized;
}

export interface DocumentItem {
  kind: "cv" | "portfolio";
  label: Localized;
  subtitle: Localized;
  href: string;
}

export interface Profile {
  name: string;
  initials: string;
  location: Localized;
  email: string;
  github: string;
  /** null hides the link (PRD 2.6: no LinkedIn for now). */
  linkedin: string | null;
  headline: Localized;
  /** The word in the headline that gets the accent underline (must appear in headline). */
  accentWord: Localized;
  sub: Localized;
  status: Localized;
  about: Localized[];
  pillars: Localized[];
  languages: Localized;
  gpa: string;
  education: EducationItem[];
  resume: DocumentItem[];
}

export interface ProjectLink {
  label: Localized;
  href: string;
}

export interface ProjectImage {
  src: string | null;
  alt: Localized;
  caption: Localized;
}

export interface Project {
  slug: string;
  title: Localized;
  summary: Localized;
  role: Role;
  roleBadge: Localized;
  roleDetail: Localized;
  liveUrl?: string;
  context: Localized;
  period: Localized;
  tech: string[];
  facts: Localized[];
  results: Localized[];
  lessons: Localized[];
  nextSteps?: Localized[];
  links: ProjectLink[];
  note?: Localized;
  cover: { src: string | null; alt: Localized };
  gallery: ProjectImage[];
  featured: boolean;
}

export interface ExperienceItem {
  group: "work" | "organization";
  role: Localized;
  org: Localized;
  period: Localized;
  description: Localized;
}

export interface Certificate {
  title: Localized;
  issuer: string;
  date: Localized;
  description: Localized;
  verifyUrl: string | null;
  image: { src: string; alt: Localized };
}

export interface Metric {
  value: number;
  /** Optional formatting hints so the counter can render the final value exactly. */
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: Localized;
}

export interface SkillGroup {
  title: Localized;
  /** Tool names stay as plain strings; descriptive skills are localized. */
  items: (string | Localized)[];
}
