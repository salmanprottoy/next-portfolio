"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Github,
  Layers,
} from "lucide-react";
import Link from "next/link";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import { Projects, type Project, type ProjectKind } from "@/app/data/projects";

const filters: Array<{ key: "all" | ProjectKind; label: string }> = [
  { key: "all", label: "All" },
  { key: "research", label: "Research" },
  { key: "ai", label: "AI & Agents" },
  { key: "platform", label: "Systems" },
];

const kindLabels: Record<ProjectKind, string> = {
  ai: "AI System",
  platform: "Platform",
  research: "Research",
  frontend: "Frontend",
};

function DossierBody({ project }: { project: Project }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.1em] text-primary">
          {project.eyebrow}
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold leading-[1.08] tracking-[-0.025em] text-foreground sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-muted-foreground">
          {project.description}
        </p>
      </div>

      {/* Structured Spec Ledger */}
      <dl className="divide-y divide-border border-y border-border">
        <div className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-3">
          <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
            Domain
          </dt>
          <dd className="text-sm font-medium text-foreground">{kindLabels[project.kind]}</dd>
        </div>

        {project.metric && project.metricLabel && (
          <div className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-3">
            <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
              Outcome
            </dt>
            <dd className="font-display tabular-nums text-base font-semibold text-accent">
              {project.metric}{" "}
              <span className="font-mono text-xs font-normal uppercase tracking-[0.06em] text-muted-foreground">
                {project.metricLabel}
              </span>
            </dd>
          </div>
        )}

        <div className="grid grid-cols-[7.5rem_1fr] items-start gap-4 py-3">
          <dt className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground pt-1">
            Stack
          </dt>
          <dd className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                translate="no"
                className="border border-border bg-muted/40 px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {tag}
              </span>
            ))}
          </dd>
        </div>
      </dl>

      {/* External links / Case status */}
      <div className="flex flex-wrap items-center gap-4">
        {project.liveUrl && project.liveUrl !== "#" && (
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:text-accent"
          >
            <AccessibleIcon icon={ExternalLink} className="h-3.5 w-3.5" />
            Live demo
          </Link>
        )}
        {project.sourceUrl && project.sourceUrl !== "#" && (
          <Link
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:text-accent"
          >
            <AccessibleIcon
              icon={project.sourceUrl.includes("springer.com") ? BookOpen : Github}
              className="h-3.5 w-3.5"
            />
            {project.sourceUrl.includes("springer.com")
              ? "Read Springer publication"
              : project.kind === "research"
              ? "View repository"
              : "View source"}
          </Link>
        )}
        {!project.liveUrl && (!project.sourceUrl || project.sourceUrl === "#") && (
          <span className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
            <AccessibleIcon icon={Layers} className="h-3.5 w-3.5 text-primary" />
            Private production case study
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectKind>("all");
  const [selectedTitle, setSelectedTitle] = useState<string>(Projects[0].title);

  const visibleProjects =
    activeFilter === "all"
      ? Projects
      : Projects.filter((project) => project.kind === activeFilter);

  const activeIndex = Math.max(
    0,
    visibleProjects.findIndex((p) => p.title === selectedTitle)
  );
  const activeProject = visibleProjects[activeIndex] ?? visibleProjects[0];

  const handleFilterChange = (key: "all" | ProjectKind) => {
    setActiveFilter(key);
    const nextList = key === "all" ? Projects : Projects.filter((p) => p.kind === key);
    if (nextList.length > 0 && !nextList.some((p) => p.title === selectedTitle)) {
      setSelectedTitle(nextList[0].title);
    }
  };

  const stepProject = (delta: number) => {
    if (visibleProjects.length <= 1) return;
    const nextIdx = (activeIndex + delta + visibleProjects.length) % visibleProjects.length;
    setSelectedTitle(visibleProjects[nextIdx].title);
  };

  return (
    <div className="space-y-8">
      {/* Section Header + Filter Bar */}
      <div className="flex flex-col gap-5 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker">01 · Research &amp; Projects</p>
          <h2 className="mt-2 font-display text-balance text-[2.2rem] font-bold leading-[0.94] tracking-[-0.035em] text-foreground md:text-[3.1rem]">
            Research, systems, code.
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(filter.key)}
                className={`focus-ring relative min-h-11 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                  isActive
                    ? "text-primary-foreground"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 -z-0 bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* DESKTOP: Asymmetric 5 / 7 Split-Stage Architectural Dossier */}
      <div className="hidden min-[900px]:grid min-[900px]:grid-cols-12 min-[900px]:items-start min-[900px]:gap-8">
        {/* Left Rail — Interactive Index */}
        <div
          className="col-span-5 divide-y divide-border border-y border-border"
          role="list"
          aria-label="Project index"
        >
          {visibleProjects.map((project, idx) => {
            const isActive = project.title === activeProject.title;
            return (
              <div key={project.title} role="listitem" className="relative">
                {isActive && (
                  <motion.span
                    layoutId="project-rail-indicator"
                    className="absolute bottom-0 left-0 top-0 w-[3px] bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    aria-hidden="true"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedTitle(project.title)}
                  onMouseEnter={() => setSelectedTitle(project.title)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      stepProject(1);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      stepProject(-1);
                    }
                  }}
                  aria-current={isActive ? "true" : undefined}
                  className={`focus-ring flex min-h-[4.5rem] w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors ${
                    isActive
                      ? "bg-card text-foreground"
                      : "bg-transparent text-muted-foreground hover:bg-card/60 hover:text-foreground"
                  }`}
                >
                  <div className="flex min-w-0 items-baseline gap-3.5">
                    <span className="font-mono tabular-nums text-xs text-primary">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-display text-base font-semibold tracking-tight">
                        {project.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-[0.7rem] uppercase tracking-[0.06em] text-muted-foreground">
                        {kindLabels[project.kind]}
                      </span>
                    </div>
                  </div>
                  {project.metric && (
                    <span className="shrink-0 font-mono tabular-nums text-xs font-semibold text-accent">
                      {project.metric}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Right Stage — Architectural Dossier */}
        <div
          className="col-span-7 border border-border bg-card p-8 lg:p-10"
          aria-live="polite"
        >
          <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
            <span className="font-mono tabular-nums text-xs uppercase tracking-[0.12em] text-muted-foreground">
              Case {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(visibleProjects.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepProject(-1)}
                aria-label="Previous project"
                className="focus-ring touch-target flex items-center justify-center border border-border bg-background/60 p-2 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <AccessibleIcon icon={ArrowLeft} className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepProject(1)}
                aria-label="Next project"
                className="focus-ring touch-target flex items-center justify-center border border-border bg-background/60 p-2 text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              >
                <AccessibleIcon icon={ArrowRight} className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <DossierBody project={activeProject} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* MOBILE: Single-Open Swiss Accordion */}
      <div className="divide-y divide-border border-y border-border min-[900px]:hidden">
        {visibleProjects.map((project, idx) => {
          const isOpen = project.title === activeProject.title;
          const panelId = `project-panel-${idx}`;
          return (
            <div key={project.title} className={isOpen ? "bg-card" : "bg-transparent"}>
              <button
                type="button"
                onClick={() => setSelectedTitle(project.title)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="focus-ring flex min-h-[4rem] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
              >
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="font-mono tabular-nums text-xs text-primary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate font-display text-base font-semibold text-foreground">
                    {project.title}
                  </span>
                </div>
                <AccessibleIcon
                  icon={ChevronDown}
                  className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-accent" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div id={panelId} className="border-t border-border px-4 py-5">
                  <DossierBody project={project} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
