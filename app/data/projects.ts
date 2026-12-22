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
    title: "Production RAG platform",
    eyebrow: "Production AI · Brand Cloud",
    description:
      "Production document-QA platform built with LangChain, ChromaDB vector retrieval, multi-LLM routing, Redis response caching, and repeatable Docker deployments.",
    tags: ["RAG", "LLMs", "Vector search", "LangChain", "ChromaDB", "Redis", "Docker"],
    kind: "ai",
    metric: "Multi-LLM",
    metricLabel: "retrieval",
  },
  {
    title: "An LLM-based Conversational Interface for Explainable NIMBUS",
    eyebrow: "MSc Thesis · Explainable AI (DESDEO)",
    description:
      "Grounded LLM conversational interface in Python and FastAPI for DESDEO's Explainable NIMBUS method. Grounds every explanation in computed solver artifacts (KKT and Lagrange multipliers, trade-off matrices, SHAP values, preference history) with a schema verifier and provenance logging, running local LLM inference via Ollama and CSC Roihu GPU nodes alongside a SvelteKit web interface.",
    tags: ["Python", "FastAPI", "LLMs", "Ollama", "SvelteKit", "XAI"],
    kind: "ai",
    metric: "Grounded",
    metricLabel: "KKT & SHAP",
    sourceUrl: "https://github.com/salmanprottoy/DESDEO",
  },
  {
    title: "Picky — Berry-Picking Assistant",
    eyebrow: "AI/ML & Mobile · Full-Stack",
    description:
      "AI-assisted wild-berry foraging platform combining YOLO11 (ONNX) photo berry detection, XGBoost yield prediction, and OWL/SPARQL ontology reasoning for explainable alerts. Built the React Native (Expo) app in TypeScript with MapLibre and Jest CI, plus the React/Vite operator console integrated with the NestJS, PostgreSQL, and PostGIS API.",
    tags: ["YOLO11", "XGBoost", "OWL/SPARQL", "React Native", "TypeScript", "NestJS", "PostGIS"],
    kind: "platform",
    metric: "YOLO11 + XGBoost",
    metricLabel: "AI + PostGIS",
    sourceUrl: "https://github.com/khawajaawais1/picky-berry-assistant",
  },
  {
    title: "Forest Fire Management Multi-Agent System",
    eyebrow: "Multi-Agent Systems · 2026",
    description:
      "Coordinated autonomous agents for fire detection, monitoring, and response workflows using JADE, Java, Python, CrewAI, and local Ollama LLM integration.",
    tags: ["JADE", "Java", "Python", "CrewAI", "Ollama", "Multi-Agent"],
    kind: "ai",
    metric: "JADE",
    metricLabel: "agents",
    sourceUrl: "https://github.com/mushfiqulIslam/ForestFireMAS",
  },
  {
    title: "Multi-Tenant Travel Data Platform",
    eyebrow: "Distributed systems · W3 Engineers",
    description:
      "Go and Node.js REST/GraphQL APIs powering dozens of travel sites from one multi-tenant backend, with Django-to-Go service migration and async AWS SQS data pipelines.",
    tags: ["Go", "Node.js", "REST", "GraphQL", "AWS SQS", "EFS"],
    kind: "platform",
    metric: "30+",
    metricLabel: "domains",
  },
  {
    title: "Bangla Fake-News Detection",
    eyebrow: "Published research · Springer ICFIR 2021",
    description:
      "Co-authored Springer study on the 50K-instance BanFakeNews dataset (97% class skew). Raised F1 from 67.6% baseline to 93.1% with SMOTE and 79.1% via stacked generalization.",
    tags: ["Python", "NLP", "TensorFlow", "Model Stacking", "SMOTE"],
    kind: "research",
    metric: "93.1%",
    metricLabel: "F1 (SMOTE)",
    sourceUrl: "https://link.springer.com/chapter/10.1007/978-981-19-2445-3_51",
  },
];
