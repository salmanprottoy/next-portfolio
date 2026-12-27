"use client";

import AccessibleIcon from "@/components/ui/AccessibleIcon";
import {
  BarChart3,
  BookOpen,
  Cloud,
  Code2,
  Database,
  Eye,
  Layers,
  MessageSquare,
  Server,
  Users,
} from "lucide-react";
import {
  SiDocker,
  SiDjango,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
  SiGo,
} from "react-icons/si";
import {
  CountUpValue,
  LightSweepSurface,
  PopIn,
} from "@/components/ui/MotionPrimitives";

interface Skill {
  name: string;
  icon: string;
}

interface SkillsSectionProps {
  skills: Skill[];
}

const skillCategories: Array<{
  key: string;
  label: string;
  icon: React.ElementType;
  skills: string[];
}> = [
  {
    key: "languages",
    label: "Languages",
    icon: Code2,
    skills: ["Python", "TypeScript", "JavaScript", "Go", "Java", "C/C++"],
  },
  {
    key: "backend",
    label: "Backend / API",
    icon: Server,
    skills: ["FastAPI", "Node.js", "NestJS", "Express.js", "Django", "Kafka", "REST APIs", "GraphQL", "WebSockets"],
  },
  {
    key: "frontend",
    label: "Frontend / Mobile",
    icon: Layers,
    skills: ["React.js", "React Native", "Next.js", "Vue.js", "Tailwind CSS"],
  },
  {
    key: "data",
    label: "Data stores",
    icon: Database,
    skills: ["PostgreSQL", "pgvector", "PostGIS", "MongoDB", "Redis", "ChromaDB", "DynamoDB", "OpenSearch", "MySQL"],
  },
  {
    key: "cloud",
    label: "Cloud / DevOps",
    icon: Cloud,
    skills: ["AWS", "Docker", "Kubernetes", "Helm", "Terraform", "OpenTelemetry", "CI/CD", "Vercel", "Nginx"],
  },
  {
    key: "ai",
    label: "AI / ML",
    icon: BarChart3,
    skills: ["RAG", "LLMs", "LangGraph", "LangChain", "MCP", "CrewAI", "vLLM", "PyTorch", "QLoRA / DPO", "TensorFlow", "Vector Search", "Multi-Agent Systems", "NLP"],
  },
];

const skillIconMap: Record<string, React.ElementType> = {
  Python: SiPython,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Go: SiGo,
  Java: Code2,
  "C/C++": Code2,
  "React.js": SiReact,
  "React Native": SiReact,
  "Next.js": SiNextdotjs,
  "Vue.js": SiVuedotjs,
  "Tailwind CSS": SiTailwindcss,
  FastAPI: SiPython,
  Kafka: Server,
  pgvector: Database,
  Kubernetes: Cloud,
  Helm: Cloud,
  Terraform: Cloud,
  OpenTelemetry: Eye,
  LangGraph: Layers,
  MCP: Server,
  vLLM: Eye,
  PyTorch: BarChart3,
  "QLoRA / DPO": BarChart3,
  "Node.js": SiNodedotjs,
  NestJS: Server,
  "Express.js": Server,
  Django: SiDjango,
  "REST APIs": Code2,
  GraphQL: MessageSquare,
  WebSockets: MessageSquare,
  PostgreSQL: SiPostgresql,
  PostGIS: SiPostgresql,
  MongoDB: SiMongodb,
  Redis: Database,
  ChromaDB: Database,
  DynamoDB: Database,
  OpenSearch: Database,
  MySQL: Database,
  AWS: Cloud,
  Docker: SiDocker,
  "CI/CD": SiGit,
  Vercel: SiVercel,
  Nginx: Server,
  RAG: BookOpen,
  LLMs: Eye,
  LangChain: Layers,
  CrewAI: Users,
  TensorFlow: BarChart3,
  "Vector Search": Database,
  "Multi-Agent Systems": Users,
  NLP: BookOpen,
  Git: SiGit,
  REST: Code2,
  "RAG Pipelines": BookOpen,
  "LLMs integration": Eye,
};

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const categorized = skillCategories
    .map((category) => ({
      ...category,
      matched: category.skills
        .map((name) => skills.find((skill) => skill.name === name))
        .filter((skill): skill is Skill => Boolean(skill)),
    }))
    .filter((category) => category.matched.length > 0);

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-5">
        <div className="mb-2 flex items-center gap-3">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.13em] text-primary">
            Technical arsenal — Chakra disciplines
          </span>
          <span className="h-px flex-1 max-w-16 bg-border" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="font-display text-balance text-[1.7rem] font-semibold tracking-[-0.02em] text-foreground md:text-[2rem]">
            The tools behind the work.
          </h3>
          <p className="max-w-sm text-sm leading-[1.65] text-muted-foreground sm:text-right">
            Product interfaces → distributed services → cloud → applied AI. One ledger.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categorized.map((category, catIdx) => (
          <PopIn key={category.key} delay={catIdx * 0.05} className="h-full">
            <LightSweepSurface className="h-full">
              <article className="skill-panel overshoot-hover h-full border border-border bg-card p-4 transition-colors hover:border-primary/40">
                <div className="mb-4 flex items-center gap-2.5 border-b border-border/60 pb-3">
                  <div className="flex h-7 w-7 items-center justify-center border border-border bg-muted/30 text-primary">
                    <AccessibleIcon icon={category.icon} className="h-3.5 w-3.5" />
                  </div>
                  <h4 className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-foreground">
                    {category.label}
                  </h4>
                  <span className="ml-auto font-mono text-[0.68rem] text-primary">
                    <CountUpValue value={category.matched.length.toString().padStart(2, "0")} duration={700} />
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.matched.map((skill) => {
                    const Icon = skillIconMap[skill.name] || Code2;
                    return (
                      <span
                        key={skill.name}
                        className="overshoot-hover inline-flex min-h-8 items-center gap-1.5 border border-border bg-muted/15 px-2 py-1 font-mono text-[0.68rem] font-medium tracking-[0.02em] text-muted-foreground hover:border-primary/40 hover:text-foreground"
                      >
                        <AccessibleIcon icon={Icon} className="h-3 w-3 text-primary/70" />
                        <span translate="no">{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </article>
            </LightSweepSurface>
          </PopIn>
        ))}
      </div>
    </div>
  );
}
