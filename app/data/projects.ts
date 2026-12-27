// ═══════════════════════════════════════════════════════════════
//  PROJECTS — Curated high-signal systems synced with resume
// ═══════════════════════════════════════════════════════════════

export type ProjectKind = "ai" | "platform" | "research" | "frontend";

export interface Project {
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  kind: ProjectKind;
  metric?: string;
  metricLabel?: string;
  liveUrl?: string;
  sourceUrl?: string;
}

export const Projects: Project[] = [
  {
    title: "An LLM-based Conversational Interface for Explainable NIMBUS",
    eyebrow: "MSc Thesis · Explainable AI (DESDEO)",
    description:
      "Grounded LLM conversational interface in Python and FastAPI for DESDEO's Explainable NIMBUS method. Every explanation draws on computed solver artifacts (KKT and Lagrange multipliers, trade-off matrices, SHAP values, and preference history) with a schema verifier and provenance logging, local LLM inference via Ollama and CSC Roihu GPU nodes, and a SvelteKit web interface.",
    tags: ["Python", "FastAPI", "LLMs", "Ollama", "SvelteKit", "XAI"],
    kind: "research",
    metric: "Grounded",
    metricLabel: "KKT & SHAP",
    sourceUrl: "https://github.com/salmanprottoy/DESDEO",
  },
  {
    title: "Bangla Fake-News Detection",
    eyebrow: "Published research · Springer ICFIR 2021",
    description:
      "Co-authored Springer study on the 50K-instance BanFakeNews dataset (97% class skew). Raised F1 from 67.6% baseline to 93.1% with SMOTE and reached 79.1% with stacked generalization (17 Google Scholar citations). Received the Vice Chancellor's Award at AIUB.",
    tags: ["Python", "NLP", "TensorFlow", "Model Stacking", "SMOTE"],
    kind: "research",
    metric: "93.1%",
    metricLabel: "F1 (SMOTE)",
    sourceUrl: "https://link.springer.com/chapter/10.1007/978-981-19-2445-3_51",
  },
  {
    title: "Kestrel: Eval-First Agentic RAG & MCP Platform",
    eyebrow: "Open-Source AI · Apache-2.0",
    description:
      "Self-hostable corrective LangGraph RAG and FastMCP platform over a single PostgreSQL 17 store with pgvector halfvec HNSW, TSVECTOR GIN, and SQL RRF. Cut HNSW index size by 49.92% with zero sequential scans on 10,200 rows, reaching 100% abstention across 54 cases and zero PII leaks across 22 OpenTelemetry traces, with four-layer CI gates, a kind-verified Helm chart, and validated AWS Terraform modules.",
    tags: ["Python", "FastAPI", "LangGraph", "FastMCP", "PostgreSQL 17", "pgvector", "OpenTelemetry", "Next.js 15"],
    kind: "ai",
    metric: "3.12 ms",
    metricLabel: "p95 hybrid RRF",
    sourceUrl: "https://github.com/salmanprottoy/kestrel",
  },
  {
    title: "Stratum: Multi-Tenant Ingestion & Hybrid Search Backend",
    eyebrow: "Distributed Systems · Apache-2.0",
    description:
      "Event-driven backend pairing a Go ingest API and Python AI worker with PostgreSQL pgvector halfvec, a transactional outbox (FOR UPDATE SKIP LOCKED), Kafka or Azure Service Bus, SHA-256 tenant isolation, claim-token worker fencing, and an external stale-lease sweeper. Verified on kind and KEDA across a 42,559-iteration k6 spike (0.00% errors) with multi-arch Trivy-scanned GHCR images.",
    tags: ["Go", "Python", "PostgreSQL", "pgvector", "Kafka", "Kubernetes", "KEDA", "Terraform"],
    kind: "platform",
    metric: "90.0%",
    metricLabel: "Hit@1 · 0% err",
    sourceUrl: "https://github.com/salmanprottoy/stratum",
  },
  {
    title: "BabelGate: Multilingual LLM Post-Training & Serving Harness",
    eyebrow: "LLM Evaluation & Serving · Apache-2.0",
    description:
      "Evidence-gated multilingual (en/fi/bn) QLoRA SFT, DPO, and vLLM serving harness enforcing sequential Gate 0 to Gate 3 checks and an artifact-driven model card CI drift check. Measured 5.91x vs 1.41x Bangla tokenizer fertility (Qwen3-8B vs Gemma-3-4B-it) and ran pilot L4 GPU SFT/DPO and vLLM sweeps where native FP8 reached 407.63 tok/s and cut p95 inter-token latency by 40.0%.",
    tags: ["Python", "PyTorch", "QLoRA", "DPO", "vLLM", "lm-eval", "safetensors", "Helm"],
    kind: "research",
    metric: "1.66x",
    metricLabel: "FP8 vLLM L4",
    sourceUrl: "https://github.com/salmanprottoy/babelgate",
  },
  {
    title: "Picky: Berry-Picking Assistant",
    eyebrow: "AI/ML & Mobile · Full-Stack",
    description:
      "Wild-berry foraging platform combining YOLO11 (ONNX) photo berry detection, XGBoost yield prediction, and OWL/SPARQL ontology reasoning for explainable alerts. Built the React Native (Expo) app in TypeScript with MapLibre and Jest CI, plus the React/Vite operator console and its NestJS, PostgreSQL, and PostGIS API.",
    tags: ["YOLO11", "XGBoost", "OWL/SPARQL", "React Native", "TypeScript", "NestJS", "PostGIS"],
    kind: "ai",
    metric: "YOLO11 + XGBoost",
    metricLabel: "AI + PostGIS",
    sourceUrl: "https://github.com/khawajaawais1/picky-berry-assistant",
  },
  {
    title: "Forest Fire Management Multi-Agent System",
    eyebrow: "Multi-Agent Systems · 2026",
    description:
      "Multi-agent coordination system for forest fire detection, monitoring, and response workflows built with JADE, Java, Python, CrewAI, and local LLM inference via Ollama.",
    tags: ["JADE", "Java", "Python", "CrewAI", "Ollama", "Multi-Agent"],
    kind: "ai",
    metric: "JADE",
    metricLabel: "agents",
    sourceUrl: "https://github.com/mushfiqulIslam/ForestFireMAS",
  },
  {
    title: "Production RAG platform",
    eyebrow: "Production AI · Brand Cloud",
    description:
      "Document-QA platform built with LangChain, ChromaDB vector retrieval, multi-LLM integration, Redis response caching, and repeatable Docker deployments.",
    tags: ["RAG", "LLMs", "Vector search", "LangChain", "ChromaDB", "Redis", "Docker"],
    kind: "ai",
    metric: "Multi-LLM",
    metricLabel: "retrieval",
  },
  {
    title: "Multi-Tenant Travel Data Platform",
    eyebrow: "Distributed systems · W3 Engineers",
    description:
      "Go and Node.js REST and GraphQL APIs serving dozens of travel sites from one multi-tenant backend, with Django-to-Go service migration and async AWS SQS data pipelines.",
    tags: ["Go", "Node.js", "REST", "GraphQL", "AWS SQS", "EFS"],
    kind: "platform",
    metric: "30+",
    metricLabel: "domains",
  },
];
