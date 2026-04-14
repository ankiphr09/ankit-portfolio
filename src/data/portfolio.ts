import {
  Brain,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  LineChart,
  Rocket,
  ShieldCheck,
  Workflow
} from "lucide-react";

export const SITE = {
  name: "Ankit Pachauri",
  title: "Data Engineer | Aspiring Data Scientist | AI Enthusiast",
  location: "Gurugram, India",
  email: "ankiphr09@gmail.com",
  profileImage: "/profile%20pic/ankit.jpg",
  links: {
    linkedin: "https://www.linkedin.com/in/pachauriankit",
    github: "https://github.com/ankiphr09",
    email: "mailto:ankiphr09@gmail.com",
    resume: "/resume.pdf"
  }
} as const;

export const METRICS = [
  { label: "Years", value: "8+" },
  { label: "Daily volume", value: "500GB+" },
  { label: "Events/day", value: "Millions" },
  { label: "Reliability", value: "99.9%" }
] as const;

export const ABOUT = {
  headline:
    "I design reliable, high-performance data systems — and I’m now applying that engineering mindset to Data Science and AI.",
  paragraphs: [
    "I’m a Data Engineer & Software Engineer with 8+ years of experience building cloud-native platforms, ETL pipelines, and microservices that turn messy raw data into decision-grade datasets.",
    "In my current role as Assistant Manager (Senior Data & Software Engineer) at Deloitte, I lead delivery for enterprise data initiatives spanning real-time and batch processing with Spark + Kafka, and serverless architectures on AWS.",
    "I’m transitioning deeper into Data Science / AI Engineering, focusing on production ML fundamentals, LLM/RAG systems, and end-to-end pipelines that are measurable, observable, and easy to operate."
  ],
  strengths: [
    { icon: Workflow, label: "Data pipelines", detail: "ETL, Airflow, Spark, Kafka, modeling" },
    { icon: Cloud, label: "Cloud", detail: "AWS Lambda, S3, EMR, Glue (plus GCP, Azure exposure)" },
    { icon: Code2, label: "Programming", detail: "Python, SQL, Java; APIs & microservices" },
    { icon: Brain, label: "AI/ML", detail: "ML pipelines, LLMs, RAG, evaluation basics" }
  ]
} as const;

export const EXPERIENCE = [
  {
    company: "Deloitte",
    location: "Gurugram, India",
    role: "Assistant Manager (Senior Data & Software Engineer)",
    start: "Jun 2025",
    end: "Present",
    highlights: [
      "Architected real-time + batch data pipelines with Spark and Kafka processing millions of events daily with 99.9% reliability.",
      "Built serverless, cost-efficient data platforms on AWS (Lambda, S3, EMR, Glue) that scale with demand.",
      "Implemented governance + quality checks to improve data integrity, compliance, and stakeholder trust.",
      "Developed Python/Java integration services and REST APIs improving accessibility across teams."
    ]
  },
  {
    company: "Deloitte",
    location: "Gurugram, India",
    role: "Consultant (Data Engineer)",
    start: "Oct 2021",
    end: "May 2025",
    highlights: [
      "Optimized ETL pipelines with Airflow + Spark, reducing processing time by 40% for faster analytics.",
      "Designed warehouse schemas (Redshift, BigQuery) for multi-terabyte datasets and complex analytical queries.",
      "Implemented CI/CD using Jenkins + GitHub Actions, improving release velocity by 60%.",
      "Delivered executive dashboards (Power BI/Tableau) enabling near real-time decision-making.",
      "Mentored junior engineers; received multiple On The Spot awards and a Best Team award."
    ]
  },
  {
    company: "Tata Consultancy Services (TCS)",
    location: "Noida, India",
    role: "Data Engineer",
    start: "Jan 2017",
    end: "Sep 2021",
    highlights: [
      "Engineered scalable workflows processing 500GB+ daily into data lakes/warehouses.",
      "Improved Spark query performance 3× via partitioning, tuning, and pipeline optimizations.",
      "Built data quality monitoring reducing anomalies by 70% and increasing reliability.",
      "Developed REST APIs for 100+ downstream applications with sub-second response times.",
      "Optimized cloud costs by 25% using autoscaling, right-sizing, and spot strategies."
    ]
  }
] as const;

export const SKILLS = [
  {
    category: "Programming",
    icon: Code2,
    items: ["Python", "SQL", "Java", "Bash"]
  },
  {
    category: "Data Engineering",
    icon: Database,
    items: ["ETL Pipelines", "Airflow", "Spark", "Kafka", "Data Modeling", "Data Lakes"]
  },
  {
    category: "Cloud",
    icon: Cloud,
    items: ["AWS (Lambda, S3, EMR, Glue)", "GCP", "Azure ML Studio"]
  },
  {
    category: "Data Science / AI",
    icon: Brain,
    items: ["Pandas", "NumPy", "ML basics", "ML pipelines", "LLM/RAG fundamentals"]
  },
  {
    category: "Tools",
    icon: GitBranch,
    items: ["Git", "Docker", "Kubernetes", "CI/CD (Jenkins, GitHub Actions)", "Linux", "FastAPI"]
  }
] as const;

export type Project = {
  slug: string;
  title: string;
  featured?: boolean;
  problem: string;
  solution: string;
  impact: string;
  tech: string[];
  features: string[];
  architectureNotes: string[];
  github?: string;
  demo?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "aws-etl-platform",
    title: "End-to-End Data Pipeline (ETL + AWS)",
    featured: true,
    problem:
      "Operational teams needed trustworthy, near real-time datasets from multiple sources, but pipelines were fragile, slow, and hard to observe.",
    solution:
      "Designed a cloud-native pipeline with ingestion, validation, transformation, and serving layers; added data quality gates, lineage-friendly modeling, and alerting.",
    impact:
      "Reduced processing time by ~40% and improved reliability to 99.9%+ with clearer ownership and measurable SLAs.",
    tech: ["AWS (S3, Lambda, EMR, Glue)", "Spark", "Airflow", "Kafka", "Python", "SQL"],
    features: [
      "Batch + streaming ingestion with schema evolution strategy",
      "Data quality checks and quarantine workflow",
      "Partitioning + compaction for performance/cost",
      "Operational dashboards and alerting for SLAs"
    ],
    architectureNotes: [
      "Ingestion → Raw (S3) → Validate → Curated (S3) → Transform (Spark/EMR) → Warehouse/Serving",
      "Event streaming via Kafka for near real-time consumers",
      "Orchestration via Airflow with idempotent tasks and retries"
    ],
    github: "https://github.com/",
    demo: ""
  },
  {
    slug: "titanic-ml",
    title: "Titanic ML Project (Prediction System)",
    problem:
      "A classic baseline project, reframed as a production-style ML pipeline rather than a one-off notebook.",
    solution:
      "Built a reproducible training pipeline, feature engineering, model evaluation, and a lightweight inference API with clear inputs/outputs.",
    impact:
      "Demonstrates end-to-end ML fundamentals: data prep, evaluation, leakage prevention, and deployable inference.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "FastAPI", "Docker"],
    features: [
      "Train/evaluate scripts with consistent splits",
      "Metrics + confusion matrix + threshold analysis",
      "Inference API with request validation",
      "Containerized for repeatable runs"
    ],
    architectureNotes: [
      "Dataset → preprocessing/feature pipeline → model training → evaluation report → model artifact",
      "FastAPI service loads the artifact for inference"
    ],
    github: "https://github.com/",
    demo: ""
  },
  {
    slug: "rag-agent",
    title: "AI Agent / RAG System (Knowledge Q&A)",
    problem:
      "Teams lose time searching internal docs; answers are scattered across PDFs, runbooks, and tickets.",
    solution:
      "Created a Retrieval-Augmented Generation pipeline with chunking, embeddings, vector search, and a tool-using agent to answer with citations.",
    impact:
      "Faster onboarding and troubleshooting via consistent answers, traceability, and evaluation-ready logs.",
    tech: ["Python", "Vector DB", "Embeddings", "RAG", "Prompting", "Evaluation"],
    features: [
      "Document ingestion with chunking + metadata",
      "Hybrid retrieval + reranking (optional)",
      "Answer citations and source links",
      "Guardrails: refusal + safe completion patterns"
    ],
    architectureNotes: [
      "Docs → chunking → embeddings → vector index",
      "Query → retrieve → (rerank) → synthesize with citations → log for evaluation"
    ],
    github: "https://github.com/",
    demo: ""
  }
];

export const TESTIMONIALS = [
  {
    quote:
      "Ankit is the rare engineer who combines strong system design thinking with pragmatic delivery — he consistently turns complex requirements into reliable platforms.",
    name: "Engineering Manager",
    company: "Enterprise Client (sample)"
  },
  {
    quote:
      "He raised the bar for pipeline reliability and observability. Our stakeholders finally trusted the numbers.",
    name: "Product Lead",
    company: "Analytics Team (sample)"
  }
] as const;

export const BLOG_PLACEHOLDERS = [
  {
    title: "Designing ETL for reliability: idempotency, backfills, and SLAs",
    date: "Coming soon",
    tag: "Data Engineering"
  },
  {
    title: "From pipelines to products: what changes when you ship ML",
    date: "Coming soon",
    tag: "ML Engineering"
  },
  {
    title: "RAG that works in production: retrieval, evals, and guardrails",
    date: "Coming soon",
    tag: "AI Engineering"
  }
] as const;

export const SECTION_IDS = {
  top: "top",
  about: "about",
  skills: "skills",
  projects: "projects",
  experience: "experience",
  testimonials: "testimonials",
  resume: "resume",
  blog: "blog",
  contact: "contact"
} as const;

