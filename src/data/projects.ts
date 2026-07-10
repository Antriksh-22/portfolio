import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: "shopify-ai-automation",
    title: "Shopify AI Automation POC",
    shortDescription:
      "Offline-first eCommerce automation prototype using local RAG and a multi-agent workflow for order events.",
    problem:
      "Shopify order webhooks can trigger many follow-up actions across support, inventory, marketing and risk review.",
    approach:
      "The project parses orders, verifies Shopify HMAC signatures, retrieves local policy knowledge and routes actions through support, inventory, marketing and risk agents. It ships with deterministic mock AI and an optional Sarvam comparison.",
    contribution:
      "Includes a dashboard, CLI demo, FastAPI webhook endpoint and unit tests for retrieval, orchestration and HMAC validation.",
    technologies: ["Python", "FastAPI", "Local RAG", "Multi-agent workflow", "Render", "Unit tests"],
    categories: ["rag", "api", "web"],
    githubUrl: "https://github.com/Antriksh-22/shopify-",
    liveUrl: "https://shopify-ai-automation.onrender.com/",
    featured: true,
    status: "complete"
  },
  {
    id: "assessment-recommender",
    title: "SHL Assessment Recommender",
    shortDescription:
      "Production-style FastAPI service for catalog-only conversational SHL assessment recommendation.",
    problem:
      "Assessment recommendations need to stay grounded in a supplied catalog, handle vague requests and refuse out-of-scope or unsafe prompts.",
    approach:
      "The service combines keyword, fuzzy and semantic retrieval, reranks candidates with rule-based signals, validates every returned assessment against the catalog and uses deterministic fallbacks when optional models are unavailable.",
    contribution:
      "Includes strict JSON output, guardrails, catalog validation, a lightweight knowledge graph signal, tests and Render deployment configuration.",
    technologies: ["Python", "FastAPI", "MiniLM", "TF-IDF", "Sarvam AI", "Docker", "Render"],
    categories: ["ml", "rag", "api"],
    githubUrl: "https://github.com/Antriksh-22/assessment-recc",
    liveUrl: "https://shl-assessment-recommender-kufk.onrender.com/docs",
    featured: true,
    status: "complete"
  },
  {
    id: "ed-meme-analysis",
    title: "Multimodal Eating Disorder Meme Analysis",
    shortDescription:
      "Research repository exploring multimodal detection and explanation for eating-disorder-promoting memes.",
    problem:
      "Potentially harmful meme intent may be hidden across image, OCR text and context rather than appearing in one obvious signal.",
    approach:
      "The repository describes visual feature extraction, OCR/text understanding, cross-modal fusion and explanation generation for responsible content analysis.",
    contribution:
      "Positioned here as ongoing research and manuscript work, not as a publication or accepted paper.",
    technologies: ["Python", "CLIP", "OCR", "LLM explanation", "Multimodal fusion"],
    categories: ["ml", "vision", "research"],
    githubUrl: "https://github.com/Antriksh-22/Multimodal_eating_disorder_meme_analysis",
    featured: true,
    status: "research",
    disclaimer:
      "Metrics and dataset counts are intentionally omitted from the public project card because the brief requires unresolved or changing research numbers to be handled conservatively."
  },
  {
    id: "heartguard",
    title: "HeartGuard ECG Image Analysis",
    shortDescription:
      "ML/DL project for cardiovascular anomaly prediction from ECG image and signal representations.",
    problem:
      "Manual ECG interpretation can be time-consuming and dependent on specialist availability.",
    approach:
      "The repository includes image preprocessing, signal-oriented processing, ML/DL model folders, documentation and Gradio-based deployment notes.",
    contribution:
      "Built as an applied computer-vision and medical-imaging learning project; public copy avoids clinical validation claims.",
    technologies: ["Python", "VGG16", "ResNet", "Gradio", "Jupyter Notebook", "Computer Vision"],
    categories: ["ml", "vision"],
    githubUrl: "https://github.com/Antriksh-22/HeartGuard-ECG-Image-Analysis-for-Cardiovascular-Anomaly-Detection",
    featured: true,
    status: "complete",
    disclaimer:
      "This portfolio does not describe the project as clinically validated or suitable for independent diagnosis."
  },
  {
    id: "rag-search",
    title: "LLM-based RAG Search",
    shortDescription:
      "Flask and Streamlit RAG system that searches, scrapes and summarizes web articles.",
    problem:
      "Users need concise answers from fresh web content rather than static documents alone.",
    approach:
      "The backend uses Serper search, BeautifulSoup scraping, LangChain memory and GPT-4o summarization, while Streamlit provides the query UI.",
    technologies: ["Python", "Flask", "Streamlit", "LangChain", "OpenAI GPT-4o", "BeautifulSoup"],
    categories: ["rag", "api", "web"],
    githubUrl: "https://github.com/Antriksh-22/LLM-based-RAG-search",
    featured: true,
    status: "complete"
  },
  {
    id: "comment-analyst",
    title: "Comment Analyst",
    shortDescription:
      "Customer-support automation app for classifying, routing and drafting replies for social comments.",
    problem:
      "High-volume Instagram and Facebook comments can be slow to sort manually across sales, support and complaint workflows.",
    approach:
      "The app classifies intent with a DistilBERT model, detects priority cases, routes messages to teams and uses Gemini to draft reply suggestions.",
    technologies: ["Python", "Streamlit", "DistilBERT", "Gemini", "CSV processing"],
    categories: ["ml", "web", "data"],
    githubUrl: "https://github.com/Antriksh-22/Comment_analyst",
    liveUrl: "https://commentanalyst.streamlit.app/",
    featured: true,
    status: "complete"
  },
  {
    id: "eta-challenge",
    title: "NYC Taxi ETA Challenge",
    shortDescription:
      "Trip-duration prediction system using engineered historical priors and blended XGBoost predictions.",
    problem:
      "ETA prediction depends on zone pairs, time features, passenger count and robust fallback behaviour.",
    approach:
      "The model builds zone-pair and zone-hour priors, trains XGBoost with a MAE objective and blends model output with median travel-time fallback.",
    technologies: ["Python", "XGBoost", "Feature engineering", "Docker", "Pytest"],
    categories: ["ml", "data"],
    githubUrl: "https://github.com/Antriksh-22/eta-challenge-submission",
    featured: false,
    status: "complete"
  },
  {
    id: "healthcare-relevance-api",
    title: "Healthcare AI Content Relevance API",
    shortDescription:
      "FastAPI service that scores healthcare AI article relevance and returns structured rationale metadata.",
    problem:
      "Healthcare AI teams need a repeatable way to triage industry articles against strategic themes.",
    approach:
      "The API uses Gemini to produce relevance, alignment, category labels and brief rationales from raw article content.",
    technologies: ["Python", "FastAPI", "Gemini API", "httpx", "dotenv"],
    categories: ["api", "ml"],
    githubUrl: "https://github.com/Antriksh-22/Healthcare-AI-Content-Relevance-API",
    featured: false,
    status: "complete"
  },
  {
    id: "visual-analytics-dashboard",
    title: "Visual Analytics Dashboard",
    shortDescription:
      "Power BI dashboard with charts, maps, slicers and a question-answer visual for business dataset exploration.",
    problem:
      "Business users need interactive views over sales, profit, region, segment and product dimensions.",
    approach:
      "The project uses Power BI visuals, slicers, table views, maps and a Q&A visual to support drill-down exploration.",
    technologies: ["Power BI", "Data visualization", "Dashboard design"],
    categories: ["data"],
    githubUrl: "https://github.com/Antriksh-22/Visual-Analytics-Dashboard",
    featured: false,
    status: "complete"
  }
];

export const categories = [
  { id: "all", label: "All" },
  { id: "ml", label: "ML" },
  { id: "rag", label: "RAG" },
  { id: "vision", label: "Vision" },
  { id: "api", label: "API" },
  { id: "data", label: "Data" },
  { id: "web", label: "Web" }
] as const;
