export type ProjectCategory = "ml" | "rag" | "vision" | "data" | "api" | "web" | "research";

export type ProjectStatus = "complete" | "ongoing" | "research";

export type Project = {
  id: string;
  title: string;
  shortDescription: string;
  problem: string;
  approach: string;
  contribution?: string;
  technologies: string[];
  categories: ProjectCategory[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  status: ProjectStatus;
  disclaimer?: string;
};

export type ResearchStatus = "ongoing" | "submitted" | "revising";

export type ResearchItem = {
  id: string;
  title: string;
  summary: string;
  challenge: string;
  currentWork: string[];
  methods: string[];
  ethicalNote?: string;
  manuscriptStatus?: string;
  status: ResearchStatus;
};

export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  dates: string;
  points: string[];
};
