"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Cpu, Database, Sparkles } from "lucide-react";
import AccessibleIcon from "@/components/ui/AccessibleIcon";

interface TraceScenario {
  id: string;
  label: string;
  query: string;
  latency: string;
  chunks: Array<{
    source: string;
    score: number;
    snippet: string;
  }>;
  attributions: Array<{
    token: string;
    weight: number;
    high?: boolean;
  }>;
  answer: string;
}

const SCENARIOS: TraceScenario[] = [
  {
    id: "rag",
    label: "RAG stack",
    query: "How did Salman architect the production RAG platform?",
    latency: "42ms · Redis cache",
    chunks: [
      {
        source: "Brand Cloud · Production RAG",
        score: 0.96,
        snippet: "LangChain ingestion + ChromaDB vector search + multi-LLM routing",
      },
      {
        source: "Deployment · Docker & Redis",
        score: 0.91,
        snippet: "Redis response caching packaged in repeatable Docker containers",
      },
    ],
    attributions: [
      { token: "LangChain", weight: 0.92, high: true },
      { token: "ChromaDB", weight: 0.88, high: true },
      { token: "Multi-LLM", weight: 0.81 },
      { token: "Redis", weight: 0.74 },
      { token: "Docker", weight: 0.68 },
    ],
    answer:
      "Built an end-to-end document-QA platform using LangChain, ChromaDB vector retrieval, multi-LLM routing, Redis caching, and containerized Docker deployments.",
  },
  {
    id: "xai",
    label: "XAI thesis",
    query: "What is his current research in Explainable AI?",
    latency: "68ms · JYU index",
    chunks: [
      {
        source: "University of Jyväskylä · MSc AI",
        score: 0.97,
        snippet: "Explainable NIMBUS (DESDEO): LLM explanations grounded in KKT & SHAP artifacts",
      },
      {
        source: "Springer ICFIR · Published Paper",
        score: 0.89,
        snippet: "Imbalance handling (SMOTE) & model stacking on 50K BanFakeNews",
      },
    ],
    attributions: [
      { token: "Explainable NIMBUS", weight: 0.96, high: true },
      { token: "KKT & SHAP", weight: 0.88, high: true },
      { token: "DESDEO", weight: 0.82 },
      { token: "Ollama", weight: 0.74 },
      { token: "Springer", weight: 0.65 },
    ],
    answer:
      "Building a grounded LLM conversational interface in Python/FastAPI for DESDEO's Explainable NIMBUS method, verified against KKT multipliers, trade-off matrices, and SHAP values.",
  },
  {
    id: "systems",
    label: "Go & AWS",
    query: "How does he handle scale and zero-downtime migrations?",
    latency: "54ms · trace verified",
    chunks: [
      {
        source: "Brand Cloud · Amazon RDS",
        score: 0.95,
        snippet: "Zero-downtime CMS migration to managed PostgreSQL on Amazon RDS",
      },
      {
        source: "W3 Engineers · Go & SQS",
        score: 0.92,
        snippet: "Django → Go migration + async AWS SQS pipelines across 30+ sites",
      },
    ],
    attributions: [
      { token: "Zero-downtime", weight: 0.94, high: true },
      { token: "Go APIs", weight: 0.87, high: true },
      { token: "PostgreSQL RDS", weight: 0.82 },
      { token: "AWS SQS", weight: 0.75 },
      { token: "PostGIS", weight: 0.64 },
    ],
    answer:
      "Migrated live CMS storage to PostgreSQL on Amazon RDS with zero downtime and moved high-traffic travel services from Django to Go with async AWS SQS pipelines.",
  },
];

export default function XaiRagTracePanel() {
  const [activeId, setActiveId] = useState<string>(SCENARIOS[0].id);
  const scenario = SCENARIOS.find((s) => s.id === activeId) ?? SCENARIOS[0];

  return (
    <figure
      className="relative overflow-hidden border border-border bg-card shadow-[var(--glass-shadow)]"
      aria-labelledby="xai-trace-title"
    >
      {/* Top 2px Ki Azure -> Hanko Vermilion accent rule */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-primary via-accent to-primary"
        aria-hidden="true"
      />

      {/* Header bar */}
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <AccessibleIcon icon={Cpu} className="h-3.5 w-3.5 text-primary" />
          <span
            id="xai-trace-title"
            className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-foreground"
          >
            XAI × RAG Live Trace
          </span>
        </div>
        <span className="font-mono tabular-nums text-[0.66rem] uppercase tracking-[0.08em] text-primary">
          {scenario.latency}
        </span>
      </div>

      {/* Query Selector Tabs */}
      <div
        className="flex flex-wrap gap-1.5 border-b border-border bg-muted/25 px-4 py-2.5 sm:px-5"
        role="tablist"
        aria-label="Inspect AI engineering trace scenarios"
      >
        {SCENARIOS.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`focus-ring relative min-h-10 px-3 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.08em] transition-colors ${
                isActive
                  ? "text-primary-foreground"
                  : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="xai-trace-tab"
                  className="absolute inset-0 -z-0 bg-primary"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Trace Body */}
      <div className="p-4 sm:p-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="space-y-4"
          >
            {/* Active Prompt */}
            <div className="border-l-2 border-accent bg-muted/25 px-3.5 py-2.5">
              <p className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-muted-foreground">
                Query
              </p>
              <p className="mt-0.5 text-sm font-semibold text-foreground">{scenario.query}</p>
            </div>

            {/* Stage 1: Vector Retrieval */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-primary">
                  <AccessibleIcon icon={Database} className="h-3 w-3" />
                  01 · Vector Retrieval
                </span>
                <span className="font-mono text-[0.64rem] text-muted-foreground">cosine sim</span>
              </div>
              <div className="space-y-2">
                {scenario.chunks.map((chunk, idx) => (
                  <div
                    key={chunk.source}
                    className="border border-border bg-background/60 px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[0.66rem] font-semibold text-foreground">
                        {chunk.source}
                      </span>
                      <span className="font-mono tabular-nums text-[0.66rem] font-semibold text-accent">
                        {chunk.score.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {chunk.snippet}
                    </p>
                    <div className="mt-1.5 h-1 w-full overflow-hidden bg-muted">
                      <motion.div
                        className="h-full bg-primary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: chunk.score }}
                        transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: "left" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage 2: XAI Token Attribution */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-accent">
                  <AccessibleIcon icon={Sparkles} className="h-3 w-3" />
                  02 · XAI Attribution Weights
                </span>
                <span className="font-mono text-[0.64rem] text-muted-foreground">feature saliency</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {scenario.attributions.map((attr, idx) => (
                  <motion.span
                    key={attr.token}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22, delay: idx * 0.04 }}
                    className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[0.68rem] ${
                      attr.high
                        ? "border-accent/50 bg-accent/10 text-foreground"
                        : "border-primary/30 bg-primary/5 text-foreground"
                    }`}
                  >
                    <span>{attr.token}</span>
                    <span
                      className={`tabular-nums text-[0.64rem] font-semibold ${
                        attr.high ? "text-accent" : "text-primary"
                      }`}
                    >
                      {attr.weight.toFixed(2)}
                    </span>
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Stage 3: Grounded Output */}
            <div className="border-t border-border pt-3.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-foreground">
                  <AccessibleIcon icon={CheckCircle2} className="h-3.5 w-3.5 text-primary" />
                  03 · Grounded Output
                </span>
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.06em] text-primary">
                  Verified
                </span>
              </div>
              <p className="text-sm leading-[1.65] text-muted-foreground">{scenario.answer}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  );
}
