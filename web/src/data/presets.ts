import { StructuredResume } from '../lib/builderTypes';

export interface RolePreset {
  id: string;
  title: string;
  level: string;
  description: string;
}

export const ROLE_PRESETS: RolePreset[] = [
  {
    id: 'ai-ml-engineer',
    title: 'AI/ML Engineer',
    level: 'Applied ML · LLMs',
    description: `AI / Machine Learning Engineer (Applied GenAI)

We are hiring an AI/ML Engineer to design, fine-tune, and deploy production machine learning and LLM systems at scale.

Responsibilities:
- Architect end-to-end RAG pipelines, semantic search, and embedding workflows using Python, PyTorch, HuggingFace, and LangChain.
- Fine-tune transformer models and optimize inference latency with vLLM, ONNX, and quantization across GPU clusters.
- Build reliable ML APIs using FastAPI, Docker, Kubernetes, and AWS (S3, SageMaker, EKS) with automated CI/CD pipelines.
- Track experiments, run A/B testing, and establish rigorous model evaluation frameworks with MLflow and Weights & Biases.
- Partner cross-functionally with product and backend teams to ship measurable customer impact and maintain system observability.

Qualifications:
- Strong proficiency in Python, SQL, PyTorch, scikit-learn, pandas, and numpy.
- Hands-on experience with vector databases (Pinecone, FAISS, or Weaviate), PostgreSQL, and Redis.
- Experience with distributed systems, MLOps, Prometheus, Grafana, and GitHub Actions.
- Excellent communication, ownership, mentorship, and problem solving skills.`,
  },
  {
    id: 'fullstack-swe',
    title: 'Full-Stack SWE',
    level: 'TypeScript · Cloud',
    description: `Full-Stack Software Engineer

Join our core platform team building fast, reliable, accessible web applications and distributed APIs serving millions of requests daily.

Responsibilities:
- Build responsive, accessible frontend interfaces in React, TypeScript, Next.js, and Tailwind CSS with strong web performance.
- Design and maintain REST APIs, GraphQL endpoints, and microservices in Node.js, Python, or Go backed by PostgreSQL and Redis.
- Implement automated unit testing, integration testing, and end-to-end testing with Vitest, Jest, and Playwright.
- Own deployment reliability using Docker, Kubernetes, AWS, Terraform, and GitHub Actions CI/CD workflows.
- Drive system design reviews, code review quality, observability (OpenTelemetry, Sentry), and authentication/OAuth security.

Qualifications:
- Proficiency in TypeScript, JavaScript, React, Node.js, SQL, and Git.
- Solid foundation in data structures, algorithms, API design, and state management.
- Strong collaboration, cross-functional communication, agile execution, and bias for action.`,
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    level: 'Experimentation · Analytics',
    description: `Data Scientist — Product & Growth Analytics

We are looking for a Data Scientist to turn product telemetry into clear decisions through causal inference, statistical modeling, and experimentation.

Responsibilities:
- Design and analyze A/B testing and hypothesis testing frameworks to guide product roadmap and retention investments.
- Build predictive machine learning models (XGBoost, LightGBM, scikit-learn) for forecasting, churn prediction, and recommendation systems.
- Query and model petabyte-scale datasets using SQL, Python, PySpark, dbt, BigQuery, and Snowflake.
- Create executive-ready data visualization dashboards in Tableau, Looker, or Power BI and communicate trade-offs clearly.
- Partner with engineering to instrument product analytics events (Amplitude, Mixpanel) and verify data quality in Airflow ETL pipelines.

Qualifications:
- Strong skills in Python, SQL, statistical modeling, causal inference, regression, and feature engineering.
- Experience with pandas, numpy, scipy, Git, and cloud warehouses (BigQuery, Snowflake, or Redshift).
- Demonstrated stakeholder management, analytical thinking, storytelling, and critical thinking.`,
  },
  {
    id: 'product-engineer',
    title: 'Product Engineer',
    level: '0→1 · Full Ownership',
    description: `Product Engineer

We seek a builder-minded Product Engineer who cares equally about crisp interaction craft, system design, and measurable business outcomes.

Responsibilities:
- Own features end-to-end from Figma discovery and prototyping through React/TypeScript frontend, API design, and production launch.
- Ship fast, accessible UI using React, Next.js, Tailwind CSS, and modular design systems with sub-100ms interaction latency.
- Instrument telemetry, run A/B testing, and analyze Amplitude or Mixpanel funnels to iterate quickly on activation and retention.
- Build resilient serverless backends with Node.js, FastAPI, PostgreSQL, Supabase, or Vercel and integrate Stripe/OpenAI APIs.
- Collaborate directly with founders and designers in agile cycles, balancing speed, code quality, and observability.

Qualifications:
- Strong experience in TypeScript, React, SQL, REST APIs, Git, and cloud deployment (Vercel, AWS, or Cloudflare).
- Proven product thinking, customer obsession, prioritization, and cross-functional ownership.
- Track record of shipping 0-to-1 products with quantifiable adoption or revenue metrics.`,
  },
];

export const SAMPLE_RESUME_TEXT = `Aarav Mehta
AI & Full-Stack Software Engineer
aarav.mehta@example.com | +91 98201 44512 | Bengaluru, India | linkedin.com/in/aaravmehta | github.com/aaravmehta

SUMMARY
Machine Learning and Full-Stack Engineer specializing in production LLM systems, scalable Python/FastAPI APIs, and responsive TypeScript/React interfaces. Track record of reducing inference latency and lifting user retention across high-traffic products.

TECHNICAL SKILLS
Languages: Python, TypeScript, JavaScript, SQL, Bash
AI & ML: PyTorch, HuggingFace, LangChain, scikit-learn, RAG, Embeddings, NLP, MLflow, pandas, numpy
Web & APIs: React, Next.js, Tailwind CSS, Node.js, FastAPI, REST APIs, GraphQL
Cloud & Data: AWS, Docker, Kubernetes, PostgreSQL, Redis, FAISS, GitHub Actions, CI/CD, Git, Grafana

EXPERIENCE
Software Engineer (ML Systems) — Meridian Labs (Bengaluru) | Jun 2024 – Present
• Architected a hybrid RAG semantic search pipeline using Python, FAISS, and FastAPI, cutting p95 query latency by 42% (from 1.4s to 810ms) across 1.2M indexed documents.
• Deployed containerized inference microservices with Docker and GitHub Actions CI/CD on AWS EKS, maintaining 99.95% uptime for 38,000 monthly active users.
• Worked on internal evaluation dashboards and helped the product team review model accuracy weekly.
• Responsible for fine-tuning prompt templates and fixing API bugs reported by enterprise customers.

Data & Backend Intern — FinPulse Analytics (Mumbai) | Jan 2024 – May 2024
• Engineered automated ETL pipelines using Python, PostgreSQL, and Airflow, reducing manual reporting time by 14 hours per week.
• Built a React and TypeScript analytics view with interactive filtering, increasing analyst adoption by 31% in 60 days.
• Assisted senior engineers with unit testing and database query optimization tasks.

PROJECTS
ResumeFit AI — Privacy-First ATS Analyzer | TypeScript, React, pdfjs-dist, Python, FastAPI | github.com/aaravmehta/resumefit
• Designed a multi-gram TF-IDF scoring engine parsing PDFs entirely client-side with zero cloud uploads, analyzing 500+ test resumes in under 120ms each.
• Built an interactive Google XYZ bullet rewriter that helped early student testers raise average ATS alignment scores by 23 points.

PulseNote — Real-Time Meeting Copilot | Next.js, Whisper, PostgreSQL, Redis
• Developed real-time transcription and structured summary extraction, processing 180+ hours of audio during beta testing with 94% action-item recall.

EDUCATION
B.Tech in Artificial Intelligence & Machine Learning — SVKM's NMIMS Shirpur | 2021 – 2025
CGPA: 8.82/10 · Coursework: Distributed Systems, Deep Learning, NLP, Database Management Systems`;

export const SAMPLE_STRUCTURED_RESUME: StructuredResume = {
  contact: {
    fullName: 'Aarav Mehta',
    headline: 'AI & Full-Stack Software Engineer',
    email: 'aarav.mehta@example.com',
    phone: '+91 98201 44512',
    location: 'Bengaluru, India',
    linkedin: 'linkedin.com/in/aaravmehta',
    github: 'github.com/aaravmehta',
    portfolio: 'aaravmehta.dev',
  },
  summary:
    'Machine Learning and Full-Stack Engineer specializing in production LLM systems, scalable Python/FastAPI APIs, and responsive TypeScript/React interfaces. Proven track record reducing inference latency and lifting retention across high-traffic products.',
  skills: [
    { id: 's1', category: 'Languages', items: 'Python, TypeScript, JavaScript, SQL, Bash' },
    {
      id: 's2',
      category: 'AI & ML',
      items: 'PyTorch, HuggingFace, LangChain, scikit-learn, RAG, Embeddings, NLP, MLflow, pandas, numpy',
    },
    {
      id: 's3',
      category: 'Web & APIs',
      items: 'React, Next.js, Tailwind CSS, Node.js, FastAPI, REST APIs, GraphQL',
    },
    {
      id: 's4',
      category: 'Cloud & Data',
      items: 'AWS, Docker, Kubernetes, PostgreSQL, Redis, FAISS, GitHub Actions, CI/CD, Git, Grafana',
    },
  ],
  experience: [
    {
      id: 'e1',
      role: 'Software Engineer (ML Systems)',
      company: 'Meridian Labs',
      location: 'Bengaluru, India',
      period: 'Jun 2024 – Present',
      bullets: [
        'Architected a hybrid RAG semantic search pipeline using Python, FAISS, and FastAPI, cutting p95 query latency by 42% (from 1.4s to 810ms) across 1.2M indexed documents.',
        'Deployed containerized inference microservices with Docker and GitHub Actions CI/CD on AWS EKS, maintaining 99.95% uptime for 38,000 monthly active users.',
        'Established automated LLM evaluation suites with MLflow and golden test sets, raising citation precision from 78% to 93% across 4 production releases.',
      ],
    },
    {
      id: 'e2',
      role: 'Data & Backend Intern',
      company: 'FinPulse Analytics',
      location: 'Mumbai, India',
      period: 'Jan 2024 – May 2024',
      bullets: [
        'Engineered automated ETL pipelines using Python, PostgreSQL, and Airflow, saving 14 hours of manual analyst reporting per week.',
        'Built a React and TypeScript cohort view with indexed SQL queries, lifting weekly analyst adoption by 31% within 60 days.',
      ],
    },
  ],
  projects: [
    {
      id: 'p1',
      name: 'ResumeFit AI — Privacy-First ATS Analyzer',
      techStack: 'TypeScript, React, pdfjs-dist, Python, FastAPI',
      link: 'github.com/aaravmehta/resumefit',
      bullets: [
        'Designed a multi-gram TF-IDF scoring engine parsing PDFs entirely client-side with zero cloud storage, completing full audits in under 120ms.',
        'Built an interactive Google XYZ bullet rewriter that helped early testers lift average ATS alignment scores by 23 points.',
      ],
    },
  ],
  education: [
    {
      id: 'ed1',
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: "SVKM's NMIMS Shirpur",
      period: '2021 – 2025',
      details: 'CGPA: 8.82/10 · Distributed Systems, Deep Learning, NLP, Database Management Systems',
    },
  ],
};
