import type { ResearchItem } from "../types/portfolio";

export const researchItems: ResearchItem[] = [
  {
    id: "child-abuse-memes",
    title: "Child-Abuse-Related Meme Research",
    summary:
      "Dataset and modelling work for analysing abusive and non-abusive memes involving children, with careful handling of public-source material.",
    challenge:
      "Sensitive online memes can combine visual framing, OCR text and contextual cues in ways that are difficult to judge from a single modality.",
    currentWork: [
      "Public-source data collection, cleaning and validation",
      "OCR extraction and image-text evidence checks",
      "Annotation and label design for harmful-content classification",
      "Ethical treatment of sensitive material"
    ],
    methods: ["Dataset curation", "OCR", "Annotation design", "Multimodal classification"],
    ethicalNote:
      "Sensitive examples are not displayed on the public portfolio. The work is framed around safer online environments and responsible review.",
    status: "ongoing"
  },
  {
    id: "eating-disorder-memes",
    title: "Eating-Disorder Meme Research",
    summary:
      "Ongoing multimodal research on eating-disorder-promoting versus neutral meme analysis, including risk-aware fusion and explanation generation.",
    challenge:
      "Surface-level image or text signals may appear neutral while the combined meme context communicates harmful or promotional intent.",
    currentWork: [
      "Image, OCR text, title and contextual evidence modelling",
      "Fine-grained eating-disorder risk categories",
      "Risk-aware multimodal fusion and rationale-guided consistency",
      "Human-readable explanation generation"
    ],
    methods: ["CLIP", "OCR", "Cross-modal fusion", "Explanation generation", "Error analysis"],
    manuscriptStatus: "Manuscript communicated to Information Fusion; decision pending.",
    ethicalNote:
      "No performance claims are shown here because public-facing figures should stay aligned with the latest verified manuscript and repository state.",
    status: "submitted"
  },
  {
    id: "self-harm-memes",
    title: "Self-Harm Meme Research",
    summary:
      "Ongoing dataset curation and modelling direction for harmful, supportive, awareness-oriented, ambiguous and unrelated self-harm meme content.",
    challenge:
      "Sarcasm, implicit intent and image-text interaction can change the meaning of a meme, so human review and explainability remain central.",
    currentWork: [
      "Annotation guideline development",
      "Safety-conscious data handling",
      "Responsible multimodal classification",
      "Explainability for human review"
    ],
    methods: ["Annotation guidelines", "Multimodal evidence", "Ambiguity handling", "Human review"],
    ethicalNote:
      "The work avoids diagnostic claims and focuses on understanding online content signals.",
    status: "ongoing"
  },
  {
    id: "neurodivergence-memes",
    title: "Neurodivergence Meme Research",
    summary:
      "Research architecture for memes involving mocking, stigma, harmful language, ambiguous humour, self-referential humour and non-harmful content.",
    challenge:
      "The task needs harm-label prediction, target-condition modelling and rationale generation without implying diagnosis of individuals.",
    currentWork: [
      "OCR, visual and metadata evidence design",
      "Semantic graph construction and knowledge-enhanced reasoning",
      "Soft symbolic rules and multi-task learning",
      "Ethical annotation and adjudication"
    ],
    methods: ["Semantic graphs", "Knowledge-enhanced reasoning", "Multi-task learning", "Rationale generation"],
    ethicalNote:
      "This work focuses on understanding harmful online content and supporting responsible moderation. It is not intended to diagnose individuals or replace human judgement.",
    status: "ongoing"
  }
];

export const researchTrail = [
  "Problem Definition",
  "Ethical Public-Source Collection",
  "Candidate Filtering",
  "OCR and Metadata Extraction",
  "Annotation-Guideline Design",
  "Independent Annotation",
  "Agreement Analysis",
  "Conflict Adjudication",
  "Dataset Validation",
  "Multimodal Modelling",
  "Evaluation and Error Analysis",
  "Explainability",
  "Research Communication"
];

export const architectureStages = [
  {
    title: "Evidence Intake",
    text: "Image, OCR text, title and metadata are treated as separate evidence channels."
  },
  {
    title: "Risk-Aware Fusion",
    text: "Visual, textual and contextual signals are aligned before category and harm decisions are made."
  },
  {
    title: "Reasoning Layer",
    text: "Semantic graph signals, soft rules and task-specific labels support interpretable reasoning."
  },
  {
    title: "Human-Readable Output",
    text: "Classification, rationale and review cues are prepared for responsible moderation workflows."
  }
];
