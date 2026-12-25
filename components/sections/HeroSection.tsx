"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import { contact } from "@/app/data/Data";

import XaiRagTracePanel from "@/components/sections/XaiRagTracePanel";

const easeEditorial = [0.22, 1, 0.36, 1] as const;

interface HeroSectionProps {
  name: string;
  eyebrow?: string;
  titleA: string;
  titleB: string;
  intro?: string;
  location?: string;
  imageUrl: string;
  imageAlt: string;
  contactEmail: string;
  resumeUrl?: string;
  resumeText?: string;
  affiliationText?: string;
  ctaContactText?: string;
  ctaScrollText?: string;
}

export default function HeroSection({
  name,
  titleA,
  titleB,
  intro,
  location = "Jyväskylä, Finland",
  imageUrl,
  imageAlt,
  contactEmail,
  resumeUrl = "/api/resume",
  resumeText = "CV",
  affiliationText = "MSc Artificial Intelligence · University of Jyväskylä",
  ctaContactText = "Contact",
  ctaScrollText = "Research & work",
}: HeroSectionProps) {
  const nameParts = name.trim().split(/\s+/);
  const nameBreak = Math.ceil(nameParts.length / 2);
  const firstNameLine = nameParts.slice(0, nameBreak).join(" ");
  const secondNameLine = nameParts.slice(nameBreak).join(" ");

  return (
    <div className="hero-stage grid min-w-0 items-center gap-12 min-[900px]:grid-cols-12 min-[900px]:gap-10 xl:gap-14">
      {/* LEFT — 7-col Swiss-Japanese Editorial Anchor */}
      <div className="relative z-10 min-w-0 min-[900px]:col-span-7">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: easeEditorial }}
          className="mb-7 flex items-center gap-3.5"
        >
          <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-border bg-muted">
            <Image
              src={imageUrl.includes("s3") ? imageUrl : "/salman-256.webp"}
              alt={imageAlt}
              width={128}
              height={128}
              sizes="56px"
              className="h-full w-full object-cover object-top"
              priority
              fetchPriority="high"
              decoding="sync"
            />
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
              <AccessibleIcon icon={MapPin} className="h-3.5 w-3.5 shrink-0 text-primary" />
              {location}
            </p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.06em] text-foreground">
              <AccessibleIcon icon={GraduationCap} className="h-3.5 w-3.5 shrink-0 text-accent" />
              {affiliationText}
            </p>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, delay: 0.06, ease: easeEditorial }}
          className="font-display text-[clamp(2.75rem,5.8vw,5.6rem)] font-bold leading-[0.88] tracking-[-0.04em] text-foreground"
        >
          <span className="block">{firstNameLine.toUpperCase()}</span>{" "}
          <span className="block text-primary">{secondNameLine.toUpperCase()}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.12, ease: easeEditorial }}
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          <span className="title-chip border-primary/30 bg-primary/10 text-foreground">{titleA}</span>
          <span className="title-chip title-chip-accent">{titleB}</span>
        </motion.div>

        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.15, ease: easeEditorial }}
            className="mt-5 max-w-[58ch] text-base leading-[1.68] text-muted-foreground"
          >
            {intro}
          </motion.p>
        )}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, delay: 0.18, ease: easeEditorial }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="focus-ring command-button group">
            {ctaScrollText}
            <AccessibleIcon icon={ArrowDown} className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>

          <Link href={resumeUrl} target="_blank" rel="noopener noreferrer" className="focus-ring ghost-button">
            <AccessibleIcon icon={FileText} className="h-3.5 w-3.5 text-primary" />
            {resumeText}
          </Link>

          <Link href={`mailto:${contactEmail}`} className="focus-ring text-button group">
            <AccessibleIcon icon={Mail} className="h-3.5 w-3.5" />
            {ctaContactText}
            <AccessibleIcon icon={ArrowUpRight} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.36, delay: 0.24, ease: easeEditorial }}
          className="mt-9 flex items-center gap-5 border-t border-border pt-5"
        >
          <Link
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={Github} className="h-4 w-4" />
            GitHub
          </Link>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Link
            href={contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={BookOpen} className="h-4 w-4" />
            ORCID
          </Link>
          <span className="h-3 w-px bg-border" aria-hidden="true" />
          <Link
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={Linkedin} className="h-4 w-4" />
            LinkedIn
          </Link>
        </motion.div>
      </div>

      {/* RIGHT — 5-col Interactive XAI & RAG Live Trace */}
      <div className="relative z-10 mx-auto min-w-0 w-full max-w-[32rem] min-[900px]:col-span-5 min-[900px]:mx-0 min-[900px]:ml-auto">
        <XaiRagTracePanel />
      </div>
    </div>
  );
}
