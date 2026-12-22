// ═══════════════════════════════════════════════════════════════
//  PORTFOLIO CONFIG — EDIT THIS FILE TO CUSTOMIZE YOUR SITE
// ═══════════════════════════════════════════════════════════════
//  All personal content lives here so the UI can stay focused on
//  telling the story clearly.
// ═══════════════════════════════════════════════════════════════

// ─── Site / Branding ───────────────────────────────────────────
export const siteConfig = {
  fullName: "Md Salman Hossan Prottoy",
  shortName: "SP",
  defaultTitle: "Md Salman Hossan Prottoy — AI Engineer | Full-Stack Software Engineer",
  jobTitle: "AI Engineer | Full-Stack Software Engineer",
  metaDescription:
    "AI Engineer & Full-Stack Software Engineer with 4+ years building production RAG, full-stack and AI-enabled systems — RAG platform with document ingestion, multi-LLM retrieval, vector search, caching & Docker deployment. MSc Artificial Intelligence at University of Jyväskylä.",
  siteUrl: "https://salmanprottoy.vercel.app",
  author: "Md Salman Hossan Prottoy",
  twitterHandle: "salman_prottoy",
  lastUpdated: "December 2026",
};

// ─── Contact ───────────────────────────────────────────────────
export const contact = {
  email: "salman.prottoy@gmail.com",
  phone: "+358449550788",
  location: "Jyväskylä, Finland",
  linkedin: "https://linkedin.com/in/salman-prottoy",
  github: "https://github.com/salmanprottoy",
};

// ─── Hero Section ─────────────────────────────────────────────
export const heroConfig = {
  name: siteConfig.fullName,
  eyebrow: "AI Engineer · Full-Stack Software Engineer",
  titleA: "AI Engineer",
  titleB: "Full-Stack Software Engineer",
  location: "Jyväskylä, Finland",
  intro:
    "I build production AI and full-stack systems end to end—from RAG retrieval and multi-agent workflows to zero-downtime data platforms—using TypeScript, Python, Go, React, and AWS.",
  availabilityText: "Open to AI & Full-Stack roles · Full Finnish work auth · Available Jan 2027",
  ctaContactText: "Contact me",
  ctaScrollText: "View selected work",
};

// ─── Impact Signals ────────────────────────────────────────────
export const impactStats = [
  { value: "93.1%", label: "F1 on published Bangla fake-news study" },
  { value: "0", label: "downtime — CMS to PostgreSQL on RDS" },
  { value: "40%", label: "of travel platform API endpoints shipped" },
  { value: "4+", label: "years production experience" },
];

// ─── Working Focus ─────────────────────────────────────────────
export const focusAreas = [
  {
    label: "SHIP",
    title: "Production-minded",
    description:
      "From zero-downtime PostgreSQL on RDS to GitHub CI/CD with DevSecOps, I care about what keeps software dependable after launch.",
  },
  {
    label: "EXPLORE",
    title: "Applied AI",
    description:
      "RAG, multi-LLM retrieval, vector search, CrewAI multi-agent systems — building LLM experiences that survive real usage, not just demos.",
  },
  {
    label: "CONNECT",
    title: "Team multiplier",
    description:
      "Sprint planning for 5 engineers, mentoring 2–3 juniors, and turning lessons into reusable components and clear standards.",
  },
];

// ─── Social Links ─────────────────────────────────────────────
export const socialMedia = [
  {
    name: "linkedin",
    label: "LinkedIn",
    link: "https://linkedin.com/in/salman-prottoy/",
  },
  {
    name: "github",
    label: "GitHub",
    link: "https://github.com/salmanprottoy/",
  },
  {
    name: "facebook",
    label: "Facebook",
    link: "https://fb.com/salman.prottoy1/",
  },
  {
    name: "twitter",
    label: "Twitter",
    link: "https://twitter.com/salman_prottoy/",
  },
  {
    name: "insta",
    label: "Instagram",
    link: "https://www.instagram.com/salman_prottoy/",
  },
  {
    name: "youtube",
    label: "YouTube",
    link: "https://www.youtube.com/channel/UCFpY-FxvOpyKavh2nr9QSSg",
  },
];

/** Social platforms shown in the header */
export const featuredSocials = ["github", "linkedin"];

// ─── Resume ────────────────────────────────────────────────────
export const resume = {
  link: "https://drive.google.com/file/d/19Xjj5BK8paFgnI-HIOxWN8R1QvAg9L5f/view",
  text: "Resume",
};

// ─── About ─────────────────────────────────────────────────────
export const AboutMe = [
  "Software Engineer with 4+ years building production full-stack, backend, and AI-enabled systems end-to-end — including a production RAG platform with document ingestion, multi-LLM retrieval, vector search, caching, and Docker-based deployment. Pursuing an MSc in Artificial Intelligence at the University of Jyväskylä, Finland.",
  "Skilled across Python, TypeScript, Go, Java, React/Next.js, LLM integration, vector search, and cloud infrastructure, with a track record of shipping reliable, scalable systems from backend architecture through to client-facing features. Core stack: Python, TypeScript, Go, Java, React, Next.js, Node.js, PostgreSQL, Redis, AWS (Lambda, RDS, SQS), Docker, RAG, LLMs, LangChain, Vector Search, TensorFlow.",
];

// ─── Experience ────────────────────────────────────────────────
export const Experience = [
  {
    jobTitle: "Software Engineer",
    company: "Brand Cloud Inc. · Tokyo, Japan (Remote)",
    date: "Sep 2023 — Jun 2026",
    summary:
      "Built and shipped production AI and full-stack systems (LangChain + ChromaDB RAG platform, Redis caching, Docker, Stripe billing, booking), migrated CMS data to PostgreSQL on Amazon RDS with zero downtime, automated GitHub CI/CD, and led sprint planning for a team of 5.",
    highlights: ["LangChain & ChromaDB RAG", "Redis caching & Docker", "Zero-downtime RDS migration", "Team of 5 · AWS EC2"],
    bullets: [
      "Built and shipped production AI and full-stack web applications end-to-end using Python, TypeScript, React, Next.js, and Docker.",
      "Architected a production RAG platform with LangChain, implementing document ingestion, semantic vector-search retrieval on ChromaDB, and multi-LLM integration for grounded question answering.",
      "Added Redis response caching and Docker containerisation to the RAG platform, reducing redundant LLM calls and keeping deployments repeatable.",
      "Delivered full-stack AI and SaaS features across several client products, including the RAG platform, Stripe subscription billing, and booking, using TypeScript, React, Next.js, and Vercel.",
      "Migrated production CMS data to PostgreSQL on Amazon RDS with zero downtime, giving applications a reliable managed database.",
      "Automated GitHub CI/CD pipelines and deployed services on AWS EC2 with Nginx using DevSecOps practices, making releases faster and more secure.",
      "Led sprint planning for a team of five engineers, mentored junior engineers, and ran code reviews to improve delivery speed and code quality.",
    ],
  },
  {
    jobTitle: "Junior Software Engineer",
    company: "W3 Engineers Limited · Dhaka, Bangladesh",
    date: "Nov 2021 — Aug 2023",
    summary:
      "Built scalable Go and Node.js REST & GraphQL APIs and async AWS SQS data pipelines for a multi-tenant travel platform powering dozens of sites, migrated backend services from Django to Go, and developed Flask/MySQL scraping services and Vue.js/InfluxDB monitoring dashboards.",
    highlights: ["Go & Node.js APIs", "Django → Go migration", "AWS SQS pipelines", "Vue.js & InfluxDB"],
    bullets: [
      "Built scalable backend APIs, asynchronous data pipelines, and monitoring dashboards in Go, Python, Node.js, and Vue.js for multi-tenant and enterprise systems.",
      "Designed and built a large share of the REST and GraphQL API endpoints in Go and Node.js powering dozens of domains on a multi-tenant travel platform.",
      "Built asynchronous data ingestion pipelines on AWS with Amazon SQS to unify feeds from several external providers into a single structured schema.",
      "Migrated backend services from Django to Go and ran regular performance tests to fix bottlenecks, improving API throughput and lowering response latency.",
      "Integrated Amazon EFS storage on AWS EC2 and wrote database migration scripts for smooth schema transitions and faster file access.",
      "Developed REST APIs with PostgreSQL and Swagger docs, Python Flask and MySQL data-scraping services, and Vue.js monitoring dashboards backed by InfluxDB.",
    ],
  },
];

// ─── Education ─────────────────────────────────────────────────
export const Educations = [
  {
    institution: "University of Jyväskylä · Jyväskylä, Finland",
    exam: "MSc Artificial Intelligence",
    year: "Aug 2025 — Jun 2027 (Expected)",
    detail:
      "MSc Thesis: An LLM-based Conversational Interface for Explainable NIMBUS (DESDEO · XAI)",
  },
  {
    institution: "American International University-Bangladesh · Dhaka, Bangladesh",
    exam: "BSc Computer Science & Engineering",
    year: "Jan 2018 — Sep 2021",
    detail:
      "Vice Chancellor's Award · Springer-published BSc thesis on Bangla fake-news detection",
  },
];

// ─── Awards & Publications ─────────────────────────────────────
export const Awards = [
  {
    title: "Vice Chancellor's Award, AIUB",
    date: "Mar 2023",
    description: "Awarded for the published Bangla fake-news thesis project.",
  },
];

export const Publications = [
  {
    title:
      "Approaches for Improving the Performance of Fake News Detection in Bangla: Imbalance Handling and Model Stacking",
    venue: "ICFIR 2021, LNNS 437, Springer (2022)",
    authors: "Hossain, M.M., Awosaf, Z., Prottoy, M.S.H., et al.",
    detail:
      "50K-instance BanFakeNews dataset (97% majority skew) · 93.1% F1 with SMOTE vs 67.6% baseline; 79.1% with stacked generalization",
    link: "https://link.springer.com/chapter/10.1007/978-981-19-2445-3_51",
  },
];

// ─── Languages ─────────────────────────────────────────────────
export const Languages = [
  { name: "English", level: "Professional Working Proficiency" },
  { name: "Finnish", level: "Elementary Proficiency" },
];

// ─── Skills ────────────────────────────────────────────────────
export const Skills = [
  { name: "Python", icon: "python" },
  { name: "TypeScript", icon: "typescript" },
  { name: "JavaScript", icon: "javascript" },
  { name: "Go", icon: "go" },
  { name: "SQL", icon: "postgresql" },
  { name: "Java", icon: "java" },
  { name: "C/C++", icon: "cplusplus" },
  { name: "React.js", icon: "react" },
  { name: "React Native", icon: "react" },
  { name: "Next.js", icon: "nextdotjs" },
  { name: "SvelteKit", icon: "svelte" },
  { name: "Vue.js", icon: "vuedotjs" },
  { name: "Tailwind CSS", icon: "tailwindcss" },
  { name: "FastAPI", icon: "python" },
  { name: "Node.js", icon: "nodedotjs" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Express.js", icon: "express" },
  { name: "Django", icon: "django" },
  { name: "REST APIs", icon: "rest" },
  { name: "GraphQL", icon: "graphql" },
  { name: "WebSockets", icon: "websocket" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "PostGIS", icon: "postgresql" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Redis", icon: "redis" },
  { name: "ChromaDB", icon: "chromadb" },
  { name: "DynamoDB", icon: "dynamodb" },
  { name: "OpenSearch", icon: "opensearch" },
  { name: "MySQL", icon: "mysql" },
  { name: "AWS", icon: "aws" },
  { name: "Docker", icon: "docker" },
  { name: "GitHub Actions", icon: "github" },
  { name: "CI/CD", icon: "cicd" },
  { name: "Vercel", icon: "vercel" },
  { name: "Nginx", icon: "nginx" },
  { name: "Pytest", icon: "python" },
  { name: "Jest", icon: "jest" },
  { name: "RAG", icon: "rag" },
  { name: "LLMs", icon: "llm" },
  { name: "LangChain", icon: "langchain" },
  { name: "CrewAI", icon: "crewai" },
  { name: "Ollama", icon: "llm" },
  { name: "TensorFlow", icon: "tensorflow" },
  { name: "YOLO11", icon: "tensorflow" },
  { name: "XGBoost", icon: "tensorflow" },
  { name: "Vector Search", icon: "vector" },
  { name: "Multi-Agent Systems", icon: "multiagent" },
  { name: "NLP", icon: "nlp" },
];

// ═══════════════════════════════════════════════════════════════
//  OPTIONAL: JSON-LD Structured Data (Schema.org)
// ═══════════════════════════════════════════════════════════════

export const schemaSkills = [
  "Python",
  "TypeScript",
  "Go",
  "Java",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Redis",
  "AWS Lambda",
  "AWS RDS",
  "AWS SQS",
  "Docker",
  "RAG",
  "LLMs",
  "LangChain",
  "CrewAI",
  "Vector Search",
  "TensorFlow",
  "NLP",
  "Multi-Agent Systems",
  "GraphQL",
  "REST APIs",
];

/** Country code for the current study location */
export const schemaCountryCode = "FI";
