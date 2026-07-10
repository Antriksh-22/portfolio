import type { ExperienceItem } from "../types/portfolio";

export const profile = {
  name: "Antriksh Dubey",
  title: "AI/ML Engineer and Researcher",
  location: "India",
  email: "antrikshdubey2002@gmail.com",
  github: "https://github.com/Antriksh-22",
  linkedin: "https://www.linkedin.com/in/antriksh-dubey/",
  resume: "/Antriksh_Dubey_Resume.pdf",
  summary:
    "Building multimodal AI systems, research datasets and deployable machine-learning applications for socially meaningful problems.",
  researchPositioning:
    "I am currently working on multimodal AI research for understanding sensitive and harmful online content. My work includes dataset development, multimodal architecture design, experimentation and explainability."
};

export const roles = [
  "Data Scientist",
  "AI/ML Engineer",
  "AI/ML Researcher",
  "Research Associate",
  "Applied AI Engineer"
];

export const education = {
  school: "Jaypee University of Information Technology",
  location: "Solan, Himachal Pradesh",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  dates: "August 2021 - May 2025"
};

export const experience: ExperienceItem[] = [
  {
    role: "Associate Software Engineer - Data Science",
    organization: "314e Corporation",
    location: "Bangalore, Karnataka",
    dates: "July 2025 - September 2025",
    points: [
      "Built a Gemini API-based quiz evaluation model combining semantic similarity and keyword similarity.",
      "Worked on ranked search using keyword similarity and a MiniLM cross-encoder."
    ]
  },
  {
    role: "AI Developer Intern",
    organization: "Nagent AI",
    location: "Remote",
    dates: "July 2024 - September 2024",
    points: [
      "Developed a Retrieval-Augmented Generation pipeline for enterprise AI agent workflows.",
      "Worked with Google Cloud Platform, Neo4j Aura and graph-structured data querying."
    ]
  }
];

export const skills = [
  "Python",
  "FastAPI",
  "Flask",
  "Streamlit",
  "React",
  "TypeScript",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "RAG",
  "CLIP",
  "OCR",
  "Gemini API",
  "LangChain",
  "Neo4j Aura",
  "Power BI",
  "Docker",
  "Render"
];
