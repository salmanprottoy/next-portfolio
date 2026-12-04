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
    title: "Picky — Berry-Picking Assistant",
    eyebrow: "Mobile & Cloud · University of Jyväskylä",
    description:
      "Live wild-berry zone map, GPS visit tracking, and yield predictions built with a team of seven. Shipped the React Native (Expo) app with MapLibre, React/Vite admin console, NestJS + PostGIS API, and GitHub Actions CI/CD.",
    tags: ["React Native", "TypeScript", "MapLibre", "NestJS", "PostgreSQL", "PostGIS"],
    kind: "platform",
    metric: "PostGIS",
    metricLabel: "geospatial",
  },
  {
    title: "UniPilot — AI Academic Copilot",
    eyebrow: "Hackathon · Aalto University · 2026",
    description:
      "AWS-deployed AI academic copilot on Finnish Opin.fi education data with risk scoring, AI study plans, and sidebar chat backed by API Gateway, Lambda, Bedrock, and DynamoDB via CloudFormation.",
    tags: ["TypeScript", "React", "AWS Lambda", "Bedrock", "DynamoDB", "CloudFormation"],
    kind: "ai",
    metric: "2026",
    metricLabel: "hackathon",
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
