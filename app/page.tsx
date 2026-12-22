"use client";

import Link from "next/link";
import { MotionConfig } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  FileText,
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
  Publications,
  contact,
  heroConfig,
  resume,
} from "@/app/data/Data";

const coreStackGroups = [
  {
    label: "AI & ML",
    items: ["RAG", "LangChain", "ChromaDB", "Multi-Agent (CrewAI)", "Ollama", "YOLO11", "XGBoost", "OWL/SPARQL", "XAI", "TensorFlow", "NLP"],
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
    items: ["PostgreSQL / PostGIS", "Redis", "AWS (EC2, RDS, Lambda, SQS)", "Docker", "GitHub Actions", "CI/CD", "Pytest", "Jest"],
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
              location={heroConfig.location}
              imageUrl={profileImageUrl}
              imageAlt={heroConfig.name}
              contactEmail={contact.email}
              resumeUrl={resume.link}
              resumeText={resume.text}
              availabilityText={heroConfig.availabilityText}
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
                <p className="section-kicker">02 · Track Record</p>
                <h2 className="mt-2 font-display text-balance text-[2.2rem] font-bold leading-[0.94] tracking-[-0.035em] text-foreground md:text-[2.9rem]">
                  Experience &amp; Credentials.
                </h2>

                <div className="mt-6">
                  <Link
                    href={resume.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex min-h-11 items-center gap-2 border border-border bg-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-primary transition-colors hover:border-primary hover:text-accent"
                  >
                    <AccessibleIcon icon={FileText} className="h-3.5 w-3.5" />
                    Full résumé (PDF)
                    <AccessibleIcon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {/* Core Stack — clean vertical stack ledger */}
                <div className="mt-10 space-y-5 border-t border-border pt-7">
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
              </div>

              {/* RIGHT LEDGER (8 cols) */}
              <div className="min-[900px]:col-span-8">
                {/* Full Chronological Timeline (2021–2026) */}
                <div className="divide-y divide-border border-y border-border">
                  {Experience.map((role, idx) => (
                    <article key={`${role.jobTitle}-${role.date}`} className="py-6 first:pt-0">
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

                {/* Compact 2-Column Education (XAI Thesis) & Springer Publication */}
                <div id="education" className="mt-10 grid gap-5 sm:grid-cols-2">
                  <article className="flex flex-col justify-between border border-border bg-card p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center border border-border bg-muted/40 text-primary">
                        <AccessibleIcon icon={GraduationCap} className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">Expected 2027</span>
                    </div>
                    <div className="mt-6">
                      <h3 className="font-display text-lg font-bold tracking-tight text-foreground">
                        {Educations[0].exam}
                      </h3>
                      <p className="mt-1 text-sm text-primary">{Educations[0].institution}</p>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                        MSc Thesis:{" "}
                        <span className="font-semibold text-foreground">An LLM-based Conversational Interface for Explainable NIMBUS (XAI / DESDEO)</span>.
                      </p>
                      <p className="mt-4 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
                        BSc Computer Science &amp; Engineering · AIUB (2021)
                      </p>
                    </div>
                  </article>

                  {Publications.map((pub) => (
                    <article
                      key={pub.title}
                      className="flex flex-col justify-between border border-border bg-card p-6"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex h-9 w-9 items-center justify-center border border-border bg-accent/10 text-accent">
                          <AccessibleIcon icon={BookOpen} className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">Springer · ICFIR</span>
                      </div>
                      <div className="mt-6">
                        <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                          Bangla Fake-News Detection
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                          Imbalance handling (SMOTE) &amp; model stacking on the 50K BanFakeNews dataset.
                        </p>
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
                            <AccessibleIcon icon={Award} className="h-3.5 w-3.5" />
                            {Awards[0].title}
                          </span>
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
                        </div>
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
                  Have a hard problem?
                  <span className="block text-primary">Let&apos;s build it.</span>
                </h2>
                <p className="mt-4 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
                  Jyväskylä, Finland · +358 44 955 0788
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
                <p className="text-xs text-muted-foreground">Usually replies within one business day.</p>
              </div>
            </div>
          </Section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
