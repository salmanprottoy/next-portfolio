import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, children, className }: SectionProps) {
  return (
    <section
      id={id}
      tabIndex={-1}
      className={cn(
        "section-shell relative w-full scroll-mt-24 overflow-hidden px-5 py-16 sm:px-8 md:py-20 lg:px-12 xl:py-24",
        className
      )}
    >
      <div className="relative z-10 mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}
