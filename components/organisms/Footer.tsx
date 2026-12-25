"use client";

import React from "react";
import {
  ArrowUp,
  BookOpen,
  Facebook,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { contact, resume, siteConfig, socialMedia } from "@/app/data/Data";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import useReducedMotionPreference from "@/hooks/useReducedMotionPreference";

const socialIconMap: Record<string, React.ElementType> = {
  linkedin: Linkedin,
  github: Github,
  twitter: Twitter,
  facebook: Facebook,
  insta: Instagram,
  youtube: Youtube,
};

export default function Footer() {
  const prefersReducedMotion = useReducedMotionPreference();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion === true ? "auto" : "smooth" });
  };

  return (
    <footer data-site-footer className="site-footer safe-area-inline relative z-10 w-full">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-border/70 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center sm:px-8 lg:px-12">
        <p className="font-mono text-xs">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {siteConfig.fullName}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
          {socialMedia.map((item) => {
            const Icon = socialIconMap[item.name];
            if (!Icon) return null;
            return (
              <Link
                key={item.name}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                title={item.label}
                className="focus-ring touch-target inline-flex items-center justify-center p-2.5 text-muted-foreground transition-colors hover:text-primary"
              >
                <AccessibleIcon icon={Icon} className="h-4 w-4" />
              </Link>
            );
          })}

          <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true" />

          <Link
            href={contact.orcid}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 px-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={BookOpen} className="h-3.5 w-3.5" />
            ORCID
          </Link>
          <Link
            href={resume.link}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 px-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={FileText} className="h-3.5 w-3.5" />
            {resume.text}
          </Link>
          <a
            href={`mailto:${contact.email}`}
            className="focus-ring inline-flex min-h-11 items-center gap-1.5 px-2.5 text-muted-foreground transition-colors hover:text-primary"
          >
            <AccessibleIcon icon={Mail} className="h-3.5 w-3.5" />
            Email
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="focus-ring touch-target ml-1 inline-flex items-center justify-center border border-border p-2 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Back to top"
            title="Back to top"
          >
            <AccessibleIcon icon={ArrowUp} className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
