"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import {
  BookOpen,
  Code2,
  Database,
  ExternalLink,
  Github,
  Layers,
  RotateCw,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import type { ProjectKind } from "@/app/data/projects";
import {
  CountUpValue,
  GlitchText,
  LightSweepSurface,
} from "@/components/ui/MotionPrimitives";
import useReducedMotionPreference from "@/hooks/useReducedMotionPreference";

interface ProjectCardProps {
  title: string;
  eyebrow: string;
  description: string;
  tags: string[];
  kind: ProjectKind;
  metric?: string;
  metricLabel?: string;
  liveUrl?: string;
  sourceUrl?: string;
  index?: number;
}

const kindMap: Record<ProjectKind, { icon: React.ElementType; color: string; label: string }> = {
  ai: { icon: Sparkles, color: "text-primary", label: "AI system" },
  platform: { icon: Database, color: "text-accent", label: "Platform" },
  research: { icon: BookOpen, color: "text-primary", label: "Research" },
  frontend: { icon: Code2, color: "text-accent", label: "Frontend" },
};

export default function ProjectCard({
  title,
  eyebrow,
  description,
  tags,
  kind,
  metric,
  metricLabel,
  liveUrl,
  sourceUrl,
  index = 0,
}: ProjectCardProps) {
  const visual = kindMap[kind];
  const Icon = visual.icon;
  const [flipped, setFlipped] = useState(false);
  const prefersReducedMotion = useReducedMotionPreference();

  const hasNumericMetric = metric ? /\d/.test(metric) : false;

  return (
    <div className="h-full [perspective:1200px]">
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          prefersReducedMotion !== false
            ? { duration: 0 }
            : { type: "spring", stiffness: 220, damping: 22 }
        }
      >
        {/* FRONT FACE */}
        <LightSweepSurface className="h-full [backface-visibility:hidden]">
          <article
            className={`project-card manga-panel overshoot-hover group flex h-full flex-col border border-border bg-card transition-[border-color,box-shadow] duration-200 hover:border-primary/45 ${
              index === 0 ? "project-card--featured" : ""
            }`}
          >
            <div className="flex items-start justify-between gap-4 border-b border-border p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className={`icon-tile h-8 w-8 ${visual.color} border-border bg-muted/30`}>
                  <AccessibleIcon icon={Icon} className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
                    <GlitchText text={eyebrow} />
                  </p>
                  <p className={`mt-0.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] ${visual.color} font-semibold`}>
                    {visual.label}
                  </p>
                </div>
              </div>
              {metric && metricLabel && (
                <div className="text-right">
                  <p className={`font-display tabular-nums text-xl font-semibold tracking-[-0.02em] ${visual.color}`}>
                    {hasNumericMetric ? <CountUpValue value={metric} /> : metric}
                  </p>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-muted-foreground">
                    {metricLabel}
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-display text-balance text-[1.2rem] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground transition-colors group-hover:text-primary">
                {title}
              </h3>
              <p className="mt-3 max-w-3xl flex-1 text-sm leading-[1.7] text-muted-foreground">
                {description}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-border/60 pt-4">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    translate="no"
                    className="border border-border bg-muted/20 px-2 py-1 font-mono text-[0.68rem] tracking-[0.03em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex min-h-11 items-center gap-4 border-t border-border bg-muted/10 px-4 py-2.5">
              {liveUrl && liveUrl !== "#" && (
                <Link
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live demo for ${title}`}
                  className="focus-ring inline-flex min-h-10 items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-primary hover:text-accent"
                >
                  <AccessibleIcon icon={ExternalLink} className="h-3 w-3" />
                  Live demo
                </Link>
              )}
              {sourceUrl && sourceUrl !== "#" && (
                <Link
                  href={sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View source or publication for ${title}`}
                  className="focus-ring inline-flex min-h-10 items-center gap-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-muted-foreground hover:text-foreground"
                >
                  <AccessibleIcon icon={kind === "research" ? BookOpen : Github} className="h-3 w-3" />
                  {kind === "research" ? "Publication" : "Source"}
                </Link>
              )}
              {!liveUrl && (!sourceUrl || sourceUrl === "#") && (
                <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] uppercase tracking-[0.08em] text-muted-foreground">
                  <AccessibleIcon icon={Layers} className="h-3 w-3" />
                  Private case study
                </span>
              )}
              <button
                type="button"
                onClick={() => setFlipped(true)}
                aria-label={`Flip ${title} card to inspect architecture specs`}
                className="focus-ring ml-auto inline-flex min-h-9 items-center gap-1.5 border border-border bg-card px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <AccessibleIcon icon={RotateCw} className="h-3 w-3" />
                Flip spec
              </button>
            </div>
          </article>
        </LightSweepSurface>

        {/* BACK FACE (3D Card Flip) */}
        <div
          aria-hidden={!flipped}
          className="absolute inset-0 flex h-full flex-col justify-between border border-primary/50 bg-card p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
        >
          <div>
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.12em] text-primary">
                Architecture Spec // {visual.label}
              </span>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                tabIndex={flipped ? 0 : -1}
                aria-label={`Flip ${title} card back to overview`}
                className="focus-ring inline-flex min-h-9 items-center gap-1.5 border border-border bg-muted/30 px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-foreground hover:border-accent hover:text-accent"
              >
                <AccessibleIcon icon={RotateCw} className="h-3 w-3" />
                Front
              </button>
            </div>
            <h4 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h4>
            <p className="mt-2 font-mono text-xs uppercase tracking-[0.06em] text-accent">
              Key Outcome: {metric ?? "Production shipped"} {metricLabel ?? ""}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Built for reliability, observability, and real-world constraints. Core components span{" "}
              <span className="text-foreground font-medium">{tags.slice(0, 4).join(", ")}</span>
              {tags.length > 4 ? ` + ${tags.length - 4} more` : ""}.
            </p>
          </div>
          <div className="mt-4 border-t border-border pt-3 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-muted-foreground">
            {eyebrow}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
