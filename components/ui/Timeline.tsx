"use client";

import { useState } from "react";
import AccessibleIcon from "@/components/ui/AccessibleIcon";
import { Calendar, MapPin } from "lucide-react";
import {
  BurstEffect,
  LightSweepSurface,
  LineDraw,
  OvershootReveal,
} from "@/components/ui/MotionPrimitives";

export interface TimelineEntry {
  title: string;
  subtitle: string;
  date: string;
  summary: string;
  highlights?: string[];
}

interface TimelineItemProps extends TimelineEntry {
  index: number;
}

export function TimelineItem({
  title,
  subtitle,
  date,
  summary,
  highlights,
  index,
}: TimelineItemProps) {
  const [burstKey, setBurstKey] = useState(0);

  return (
    <OvershootReveal
      delay={index * 0.06}
      direction="up"
      className="group relative pl-8 pb-5 last:pb-0 md:pl-14"
    >
      <div className="absolute bottom-0 left-[0.45rem] top-2 w-1 md:left-[0.65rem]" aria-hidden="true">
        <LineDraw orientation="vertical" delay={index * 0.1} className="h-full w-full" />
      </div>

      <button
        type="button"
        onClick={() => setBurstKey((k) => k + 1)}
        onMouseEnter={() => setBurstKey((k) => k + 1)}
        aria-label={`Role ${index + 1}: ${title}`}
        className="focus-ring absolute left-0 top-0 font-mono text-[0.58rem] font-semibold tracking-[0.08em] text-muted-foreground"
      >
        <div className="timeline-node overshoot-hover relative">
          {String(index + 1).padStart(2, "0")}
          <BurstEffect triggerKey={burstKey} />
        </div>
      </button>

      <LightSweepSurface>
        <article className="timeline-card border border-border bg-card p-5 transition-colors hover:border-primary/40 md:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="font-display text-balance text-[1.18rem] font-semibold tracking-[-0.015em] text-foreground md:text-[1.35rem]">
                {title}
              </h3>
              <div className="mt-1 flex items-start gap-1.5 font-mono text-[0.7rem] uppercase tracking-[0.05em] text-primary">
                <AccessibleIcon icon={MapPin} className="mt-0.5 h-3 w-3 shrink-0 text-primary/60" />
                <span>{subtitle}</span>
              </div>
            </div>
            <span className="date-chip inline-flex w-fit shrink-0 items-center gap-1.5">
              <AccessibleIcon icon={Calendar} className="h-3 w-3 text-accent" />
              {date}
            </span>
          </div>

          <p className="mt-3.5 max-w-3xl text-sm leading-[1.7] text-muted-foreground md:text-[0.95rem]">
            {summary}
          </p>

          {highlights && highlights.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/60 pt-3.5">
              {highlights.map((item) => (
                <span
                  key={item}
                  className="border border-border bg-muted/20 px-2.5 py-1 font-mono text-[0.66rem] tracking-[0.03em] text-foreground/85"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </article>
      </LightSweepSurface>
    </OvershootReveal>
  );
}

export default function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="mx-auto w-full max-w-5xl">
      {items.map((item, index) => (
        <TimelineItem
          key={`${item.title}-${item.subtitle}-${item.date}`}
          {...item}
          index={index}
        />
      ))}
    </div>
  );
}
