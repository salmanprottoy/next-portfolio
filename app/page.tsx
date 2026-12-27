"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Mail,
} from "lucide-react";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import Header from "@/components/organisms/Header";
import Footer from "@/components/organisms/Footer";
import Section from "@/components/ui/Section";
import HeroSection from "@/components/sections/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import {
  Awards,
  Educations,
  Experience,
  Languages,
  Publications,
  contact,
  heroConfig,
  researchInterests,
  resume,
} from "@/app/data/Data";

const coreStackGroups = [
  {
    label: "AI & ML",
    items: [
      "RAG",
      "LangGraph",
      "LangChain",
      "FastMCP",
      "ChromaDB",
      "Multi-Agent (CrewAI)",
      "PyTorch",
      "QLoRA / DPO",
      "vLLM",
      "Ollama",
      "YOLO11",
      "XGBoost",
      "OWL/SPARQL",
      "XAI",
      "TensorFlow",
      "NLP",
    ],
  },
  {
    label: "Languages",
    items: ["Python", "TypeScript", "Go", "SQL", "Java", "C/C++"],
  },
  {
    label: "Web & Mobile",
    items: ["FastAPI", "React", "Next.js", "SvelteKit", "React Native", "Node.js", "NestJS", "GraphQL"],
  },
  {
    label: "Data & Cloud",
    items: [
      "PostgreSQL / pgvector / PostGIS",
      "Redis",
      "Kafka",
      "AWS (EC2, RDS, Lambda, SQS)",
      "Docker",
      "Kubernetes / Helm",
      "Terraform",
      "OpenTelemetry",
      "GitHub Actions",
      "Pytest",
      "Jest",
    ],
  },
];

export default function Home() {
  const profileImageUrl = process.env.NEXT_PUBLIC_S3_BASE_URL
    ? `${process.env.NEXT_PUBLIC_S3_BASE_URL}/images/salmanprottoy.jpg`
    : "/salman.jpg";

  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio-shell relative min-h-screen overflow-x-clip bg-background font-sans text-foreground selection:bg-primary/25">
        <a
          id="skip-link"
          href="#main-content"
          className="focus-ring skip-link"
          onClick={(event) => {
            event.preventDefault();
            document.dispatchEvent(new Event("portfolio:skip-to-content"));
            window.requestAnimationFrame(() => {
              const mainContent = document.getElementById("main-content");
              mainContent?.focus({ preventScroll: true });
              window.history.replaceState(null, "", "#main-content");
            });
          }}
        >
          Skip to content
        </a>

        <Header />

        <main id="main-content" tabIndex={-1}>
          {/* 01. HERO */}
          <Section id="hero" className="pb-16 pt-28 md:pb-24 md:pt-36">
            <HeroSection
              name={heroConfig.name}
              eyebrow={heroConfig.eyebrow}
              titleA={heroConfig.titleA}
              titleB={heroConfig.titleB}
              intro={heroConfig.intro}
              location={heroConfig.location}
              imageUrl={profileImageUrl}
              imageAlt={heroConfig.name}
              contactEmail={contact.email}
              resumeUrl={resume.link}
              resumeText={resume.text}
              affiliationText={heroConfig.affiliationText}
              ctaContactText={heroConfig.ctaContactText}
              ctaScrollText={heroConfig.ctaScrollText}
            />
          </Section>

          {/* 02. SELECTED WORK — Split-Stage Architectural Dossier */}
          <Section id="projects" className="border-t border-border py-20 lg:py-28">
            <ProjectsSection />
          </Section>

          {/* 03. EXPERIENCE, CREDENTIALS & CORE STACK — Asymmetric 4 / 8 Swiss Split */}
          <Section id="experience" className="border-t border-border py-20 lg:py-28">
            <div className="grid gap-12 min-[900px]:grid-cols-12 min-[900px]:gap-10 xl:gap-14">
              {/* LEFT ANCHOR (4 cols, sticky on desktop) */}
              <div className="min-[900px]:col-span-4 min-[900px]:sticky min-[900px]:top-28 min-[900px]:self-start">
                <p className="section-kicker">02 · Academic &amp; Engineering Background</p>
                <h2 className="mt-2 font-display text-balance text-[2.2rem] font-bold leading-[0.94] tracking-[-0.035em] text-foreground md:text-[2.9rem]">
                  Research &amp; Experience.
                </h2>

                <div className="mt-6">
                  <Link
                    href={resume.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center gap-2 border border-border bg-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:border-primary hover:text-accent"
                  >
                    <AccessibleIcon icon={FileText} className="h-3.5 w-3.5" />
                    Curriculum Vitae (PDF)
                    <AccessibleIcon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Research Interests */}
                <div className="mt-10 border-t border-border pt-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                    Research Interests
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                    {researchInterests.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Core Stack — clean vertical stack ledger */}
                <div className="mt-8 space-y-5 border-t border-border pt-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                    Core Stack
                  </p>
                  {coreStackGroups.map((group) => (
                    <div key={group.label}>
                      <p className="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-primary">
                        {group.label}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Languages */}
                <div className="mt-8 border-t border-border pt-7">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                    Languages
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                    {Languages.map((lang) => (
                      <li key={lang.name} className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-medium text-foreground">{lang.name}</span>
                        <span className="text-muted-foreground">{lang.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RIGHT LEDGER (8 cols) */}
              <div className="min-[900px]:col-span-8">
                {/* Academic Credentials & Publication FIRST */}
                <div id="education" className="mb-10 grid gap-5 sm:grid-cols-2">
                  {Educations.map((edu) => (
                    <article
                      key={edu.exam}
                      className="flex flex-col justify-between border border-border bg-card p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-muted/40 text-primary">
                          <AccessibleIcon icon={GraduationCap} className="h-4 w-4" />
                        </span>
                        <span className="text-right font-mono text-xs text-muted-foreground">
                          {edu.year}
                        </span>
                      </div>
                      <div className="mt-6">
                        <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                          {edu.exam}
                        </h3>
                        <p className="mt-1 text-sm text-primary">{edu.institution}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {edu.detail}
                        </p>
                      </div>
                    </article>
                  ))}

                  {Publications.map((pub) => (
                    <article
                      key={pub.title}
                      className="flex flex-col justify-between border border-border bg-card p-6 sm:col-span-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border bg-accent/10 text-accent">
                          <AccessibleIcon icon={BookOpen} className="h-4 w-4" />
                        </span>
                        <span className="text-right font-mono text-xs text-muted-foreground">
                          {pub.category} · {pub.venue}
                        </span>
                      </div>
                      <div className="mt-6">
                        <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                          {pub.title}
                        </h3>
                        <p className="mt-1.5 font-mono text-xs text-primary">{pub.authors}</p>
                        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                          {pub.detail}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                              <AccessibleIcon icon={Award} className="h-3.5 w-3.5" />
                              {Awards[0].title}
                            </span>
                            <span className="font-mono text-xs text-muted-foreground">
                              {pub.citations}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-4">
                            {pub.link && (
                              <Link
                                href={pub.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="focus-ring inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-primary transition-colors hover:text-accent"
                              >
                                <AccessibleIcon icon={ExternalLink} className="h-3.5 w-3.5" />
                                Paper
                              </Link>
                            )}
                            {pub.codeUrl && (
                              <Link
                                href={pub.codeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="focus-ring inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-primary transition-colors hover:text-accent"
                              >
                                <AccessibleIcon icon={Github} className="h-3.5 w-3.5" />
                                Code
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Experience Timeline (2021–2026) */}
                <div className="divide-y divide-border border-y border-border">
                  {Experience.map((role, idx) => (
                    <article key={`${role.jobTitle}-${role.date}`} className="py-6">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono tabular-nums text-xs text-accent">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                            {role.jobTitle}
                          </h3>
                        </div>
                        <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted-foreground">
                          {role.date}
                        </span>
                      </div>

                      <p className="mt-1 pl-7 font-mono text-xs uppercase tracking-[0.06em] text-primary">
                        {role.company}
                      </p>

                      <p className="mt-3 max-w-[62ch] pl-7 text-base leading-[1.68] text-muted-foreground">
                        {role.summary}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5 pl-7">
                        {role.highlights.map((tag) => (
                          <span
                            key={tag}
                            className="border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {/* 04. CONTACT */}
          <Section id="contact" className="border-t border-border py-20 lg:py-24">
            <div className="flex flex-col gap-8 border border-border bg-card p-7 sm:p-10 md:flex-row md:items-end md:justify-between md:p-12">
              <div className="max-w-xl">
                <p className="section-kicker">03 · Contact</p>
                <h2 className="mt-3 font-display text-balance text-4xl font-bold leading-[0.94] tracking-[-0.035em] text-foreground md:text-5xl">
                  Research &amp; collaboration.
                </h2>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                  Jyväskylä, Finland ·{" "}
                  <Link
                    href={contact.orcid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                  >
                    ORCID 0000-0002-8521-1872
                  </Link>
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-2.5">
                <Link href={`mailto:${contact.email}`} className="focus-ring command-button group">
                  <AccessibleIcon icon={Mail} className="h-4 w-4" />
                  {contact.email}
                  <AccessibleIcon
                    icon={ArrowUpRight}
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </Section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
