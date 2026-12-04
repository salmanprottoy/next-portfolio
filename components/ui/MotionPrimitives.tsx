"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import useReducedMotionPreference from "@/hooks/useReducedMotionPreference";

/* ═══════════════════════════════════════════════════════════════
 *  MOTION PRIMITIVES — 20 Choreographed Motion Design Techniques
 *  Every primitive respects prefers-reduced-motion automatically.
 * ═══════════════════════════════════════════════════════════════ */

/** 1. KINETIC TYPOGRAPHY — letters flip and spin into a word */
export function KineticText({
  text,
  className = "",
  delay = 0,
  stagger = 0.028,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  if (!shouldAnimate) {
    return <span className={className}>{text}</span>;
  }

  let charIndex = 0;
  const words = text.split(" ");

  return (
    <span className={`inline-block [perspective:900px] ${className}`}>
      {words.map((word, wordIdx) => (
        <React.Fragment key={`${word}-${wordIdx}`}>
          <span className="inline-block whitespace-nowrap">
            {word.split("").map((char, idx) => {
              const currentIdx = charIndex++;
              return (
                <motion.span
                  key={`${char}-${idx}`}
                  className="inline-block will-change-transform"
                  initial={{
                    opacity: 0,
                    rotateX: -85,
                    rotateY: 22,
                    y: 18,
                    scale: 0.82,
                  }}
                  animate={{
                    opacity: 1,
                    rotateX: 0,
                    rotateY: 0,
                    y: 0,
                    scale: 1,
                  }}
                  whileHover={{
                    y: -4,
                    rotateZ: currentIdx % 2 === 0 ? -4 : 4,
                    color: "hsl(var(--accent))",
                    transition: { type: "spring", stiffness: 520, damping: 16 },
                  }}
                  transition={{
                    delay: delay + currentIdx * stagger,
                    type: "spring",
                    stiffness: 260,
                    damping: 18,
                  }}
                  style={{ transformOrigin: "50% 80%" }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
          {wordIdx < words.length - 1 ? <span className="inline-block w-[0.28em]"> </span> : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/** 2. TYPEWRITER — text shows up one letter at a time with cursor */
export function TypewriterText({
  text,
  speed = 26,
  delay = 250,
  className = "",
}: {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [displayed, setDisplayed] = useState(text);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion !== false) {
      setDisplayed(text);
      setDone(true);
      return;
    }

    setDisplayed("");
    setDone(false);
    let i = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          setDone(true);
          if (intervalId) clearInterval(intervalId);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, delay, prefersReducedMotion]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{displayed}</span>
      <span
        aria-hidden="true"
        className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-accent ${
          done ? "animate-pulse" : ""
        }`}
      />
    </span>
  );
}

/** 3. COUNT-UP — number runs up fast and lands on its final value */
export function CountUpValue({
  value,
  duration = 1100,
  className = "",
}: {
  value: string;
  duration?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion !== false) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^([^0-9.-]*)([0-9]+(?:\.[0-9]+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;

    if (target === 0) {
      // Dramatic countdown 9 -> 0 for "0 downtime"
      const startTime = performance.now();
      let raf = 0;
      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / (duration * 0.7), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(9 * (1 - eased));
        setDisplay(`${prefix}${current}${suffix}`);
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
    }

    const startTime = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Fast ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, value, duration, prefersReducedMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display}
    </span>
  );
}

/** 4. POP-IN — bounces into view instead of just appearing */
export function PopIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, scale: 0.72, y: 12 } : false}
      whileInView={shouldAnimate ? { opacity: 1, scale: 1, y: 0 } : undefined}
      viewport={{ once: true, margin: "-30px" }}
      transition={
        shouldAnimate
          ? { type: "spring", stiffness: 420, damping: 16, delay }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** 5. OVERSHOOT — goes a little past where it's going, then settles back */
export function OvershootReveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  direction?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  const offset =
    direction === "left"
      ? { x: -28, y: 0 }
      : direction === "right"
        ? { x: 28, y: 0 }
        : { x: 0, y: 26 };

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, ...offset } : false}
      whileInView={shouldAnimate ? { opacity: 1, x: 0, y: 0 } : undefined}
      viewport={{ once: true, margin: "-40px" }}
      transition={
        shouldAnimate
          ? {
              delay,
              type: "spring",
              stiffness: 290,
              damping: 14,
              mass: 0.85,
            }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** 6. MASK TRANSITION — next scene opens up inside a growing shape */
export function MaskReveal({
  children,
  shape = "circle",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  shape?: "circle" | "diagonal" | "iris";
  delay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  const shapes = {
    circle: {
      hidden: "circle(0% at 50% 50%)",
      visible: "circle(150% at 50% 50%)",
    },
    iris: {
      hidden: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    },
    diagonal: {
      hidden: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      visible: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
    },
  };

  return (
    <motion.div
      initial={
        shouldAnimate
          ? { clipPath: shapes[shape].hidden, opacity: 0.25 }
          : false
      }
      whileInView={
        shouldAnimate
          ? { clipPath: shapes[shape].visible, opacity: 1 }
          : undefined
      }
      viewport={{ once: true, margin: "-40px" }}
      transition={
        shouldAnimate
          ? { duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }
          : { duration: 0 }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** 7. SHAPE TRANSITION — angled geometric shapes sweep across and uncover the next scene */
export function ShapeSweepReveal({
  children,
  delay = 0,
  className = "",
  accentColor = "hsl(var(--primary))",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  accentColor?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={shouldAnimate ? { opacity: 0 } : false}
        animate={isInView || !shouldAnimate ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.35, delay: delay + 0.18 }}
      >
        {children}
      </motion.div>
      {shouldAnimate && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 origin-left"
          style={{
            background: `linear-gradient(110deg, ${accentColor}, hsl(var(--accent)))`,
          }}
          initial={{ scaleX: 0, x: "-10%" }}
          animate={
            isInView
              ? {
                  scaleX: [0, 1.15, 0],
                  x: ["-10%", "0%", "110%"],
                }
              : { scaleX: 0, x: "-10%" }
          }
          transition={{
            duration: 0.68,
            delay,
            ease: [0.77, 0, 0.175, 1],
          }}
        />
      )}
    </div>
  );
}

/** 8. LINE DRAW — a line draws itself on, like someone's sketching it live */
export function LineDraw({
  orientation = "horizontal",
  className = "",
  delay = 0,
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
  delay?: number;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  if (orientation === "vertical") {
    return (
      <svg
        className={className}
        viewBox="0 0 4 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M2 0 L2 100"
          fill="none"
          stroke="url(#line-draw-grad-v)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          initial={shouldAnimate ? { pathLength: 0, opacity: 0.3 } : false}
          whileInView={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        />
        <defs>
          <linearGradient id="line-draw-grad-v" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  return (
    <svg
      className={`h-2 w-full overflow-visible ${className}`}
      viewBox="0 0 400 8"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d="M0 4 L120 4 L132 1 L144 7 L156 4 L400 4"
        fill="none"
        stroke="url(#line-draw-grad-h)"
        strokeWidth="1.8"
        vectorEffect="non-scaling-stroke"
        initial={shouldAnimate ? { pathLength: 0, opacity: 0.3 } : false}
        whileInView={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
        viewport={{ once: true, margin: "-30px" }}
        transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      <defs>
        <linearGradient id="line-draw-grad-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="hsl(var(--accent))" />
          <stop offset="35%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--border))" stopOpacity="0.1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** 9. SHAPE MORPH — one shape melts smoothly into another */
const MORPH_PATHS = [
  "M50,8 C74,8 92,26 92,50 C92,74 74,92 50,92 C26,92 8,74 8,50 C8,26 26,8 50,8 Z",
  "M50,4 C80,14 96,34 88,60 C80,86 58,96 34,88 C10,80 4,54 14,30 C24,6 32,-2 50,4 Z",
  "M50,6 C68,22 94,30 90,54 C86,78 68,94 46,90 C24,86 6,72 10,48 C14,24 32,10 50,6 Z",
  "M50,10 C76,6 94,28 90,52 C86,76 74,92 50,88 C26,84 8,74 10,50 C12,26 24,14 50,10 Z",
];

export function ShapeMorphEmblem({
  className = "h-12 w-12",
}: {
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion !== false) return;
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % MORPH_PATHS.length);
    }, 2600);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="morph-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.85" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.85" />
        </linearGradient>
      </defs>
      <motion.path
        initial={{ d: MORPH_PATHS[0] }}
        animate={{ d: MORPH_PATHS[step] }}
        transition={{ duration: 1.8, ease: "easeInOut" }}
        fill="url(#morph-grad)"
        fillOpacity="0.14"
        stroke="url(#morph-grad)"
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** 10. LIQUID MOTION — shapes stretch and merge like drops of water (SVG gooey filter) */
export function LiquidMotionBar({ className = "" }: { className?: string }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const shouldAnimate = prefersReducedMotion === false;

  return (
    <div className={`relative h-8 w-36 overflow-visible ${className}`} aria-hidden="true">
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id="liquid-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div
        className="relative flex h-full w-full items-center"
        style={{ filter: "url(#liquid-goo)" }}
      >
        <span className="h-4 w-4 rounded-full bg-primary" />
        <motion.span
          className="absolute left-2 h-3.5 w-3.5 rounded-full bg-accent"
          animate={
            shouldAnimate
              ? { x: [0, 48, 92, 48, 0], scaleX: [1, 1.45, 0.9, 1.4, 1] }
              : undefined
          }
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute left-12 h-3 w-3 rounded-full bg-primary"
          animate={
            shouldAnimate
              ? { x: [0, 34, -22, 0], scale: [1, 1.25, 0.9, 1] }
              : undefined
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="ml-auto h-4 w-4 rounded-full bg-primary/90" />
      </div>
    </div>
  );
}

/** 11. BURST — lines and dots shoot out the moment something appears or is triggered */
export function BurstEffect({
  triggerKey,
  className = "",
}: {
  triggerKey: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  if (prefersReducedMotion !== false || triggerKey === 0) return null;

  const rays = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <span
      key={triggerKey}
      aria-hidden="true"
      className={`pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      {rays.map((deg, idx) => (
        <motion.span
          key={deg}
          className="absolute left-0 top-0 block origin-left"
          style={{ rotate: `${deg}deg` }}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <motion.span
            className={`block rounded-full ${
              idx % 2 === 0 ? "h-[2px] w-3 bg-accent" : "h-1.5 w-1.5 bg-primary"
            }`}
            initial={{ x: 4, scale: 0.4 }}
            animate={{ x: idx % 2 === 0 ? 34 : 26, scale: [1.1, 0.2] }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
          />
        </motion.span>
      ))}
    </span>
  );
}

/** 12. PARTICLES — lots of tiny pieces fly out and scatter on interaction */
interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  rotate: number;
}

export function ParticleTriggerButton({
  children,
  className = "",
  onClick,
  asAnchorHref,
  target,
  rel,
  ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  asAnchorHref?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [particles, setParticles] = useState<Particle[]>([]);
  const [burstKey, setBurstKey] = useState(0);

  const spawnParticles = useCallback(() => {
    if (prefersReducedMotion !== false) return;
    setBurstKey((k) => k + 1);
    const next: Particle[] = Array.from({ length: 16 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 16 + (Math.random() - 0.5) * 0.4;
      const dist = 28 + Math.random() * 44;
      return {
        id: Date.now() + i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        color: i % 3 === 0 ? "hsl(var(--accent))" : "hsl(var(--primary))",
        size: 3 + (i % 3) * 1.5,
        rotate: Math.random() * 240 - 120,
      };
    });
    setParticles(next);
    setTimeout(() => setParticles([]), 650);
  }, [prefersReducedMotion]);

  const handleInteraction = () => {
    spawnParticles();
    onClick?.();
  };

  const inner = (
    <>
      {children}
      <BurstEffect triggerKey={burstKey} />
      <span className="pointer-events-none absolute inset-0 overflow-visible" aria-hidden="true">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute left-1/2 top-1/2 block rounded-[1px]"
              style={{
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: 0,
                scale: 0.2,
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
        </AnimatePresence>
      </span>
    </>
  );

  if (asAnchorHref) {
    return (
      <a
        href={asAnchorHref}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={handleInteraction}
        onMouseEnter={spawnParticles}
        className={`relative overflow-visible ${className}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={handleInteraction}
      className={`relative overflow-visible ${className}`}
    >
      {inner}
    </button>
  );
}

/** 13. PARALLAX — near layers move faster than far ones so it feels 3D */
export function ParallaxLayer({
  children,
  speed = 40,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  const smoothY = useSpring(y, { stiffness: 140, damping: 24, mass: 0.3 });

  return (
    <div ref={ref} className={className}>
      {prefersReducedMotion === false ? (
        <motion.div style={{ y: smoothY }}>{children}</motion.div>
      ) : (
        children
      )}
    </div>
  );
}

/** 14. FLIP — turns over like a 3D card to show the other side */
export function FlipCard({
  front,
  back,
  className = "",
  frontLabel = "Flip card for details",
  backLabel = "Flip card back",
}: {
  front: React.ReactNode;
  back: React.ReactNode;
  className?: string;
  frontLabel?: string;
  backLabel?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`group relative [perspective:1200px] ${className}`}
      onClick={() => setFlipped((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setFlipped((prev) => !prev);
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={flipped ? backLabel : frontLabel}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={
          prefersReducedMotion !== false
            ? { duration: 0 }
            : { type: "spring", stiffness: 220, damping: 22 }
        }
      >
        <div className="h-full w-full [backface-visibility:hidden]">{front}</div>
        <div className="absolute inset-0 h-full w-full [backface-visibility:hidden] [transform:rotateY(180deg)]">
          {back}
        </div>
      </motion.div>
    </div>
  );
}

/** 15. MOTION TRAIL — pointer/movement leaves fading ghost copies behind it */
export function MotionTrailField({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const [active, setActive] = useState(false);

  const trail1X = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const trail1Y = useSpring(mouseY, { stiffness: 320, damping: 28 });
  const trail2X = useSpring(mouseX, { stiffness: 180, damping: 24 });
  const trail2Y = useSpring(mouseY, { stiffness: 180, damping: 24 });
  const trail3X = useSpring(mouseX, { stiffness: 100, damping: 22 });
  const trail3Y = useSpring(mouseY, { stiffness: 100, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion !== false || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (!active) setActive(true);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => setActive(false)}
      className={`relative ${className}`}
    >
      {prefersReducedMotion === false && active && (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
          <motion.span
            className="absolute -ml-2 -mt-2 h-4 w-4 rounded-full border border-primary/50 bg-primary/15"
            style={{ x: trail1X, y: trail1Y }}
          />
          <motion.span
            className="absolute -ml-3 -mt-3 h-6 w-6 rounded-full border border-primary/30 bg-primary/10"
            style={{ x: trail2X, y: trail2Y }}
          />
          <motion.span
            className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border border-accent/25 bg-accent/5"
            style={{ x: trail3X, y: trail3Y }}
          />
        </div>
      )}
      {children}
    </div>
  );
}

/** 16. GLITCH — picture/text breaks up for a second like it's malfunctioning */
export function GlitchText({
  text,
  className = "",
  active = false,
}: {
  text: string;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={`glitch-text relative inline-block ${active ? "is-glitching" : ""} ${className}`}
      data-text={text}
    >
      {text}
    </span>
  );
}

/** 17. LIGHT SWEEP — a band of light glides across a surface */
export function LightSweepSurface({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`light-sweep-surface relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/** 18. LIQUID TRANSITION — liquid wave floods in and turns into the next scene */
export function LiquidTransitionOverlay({
  active,
  onComplete,
}: {
  active: boolean;
  onComplete?: () => void;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  if (prefersReducedMotion !== false) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="h-full w-full"
            initial={{ y: "100%" }}
            animate={{ y: ["100%", "0%", "-105%"] }}
            transition={{ duration: 0.92, times: [0, 0.45, 1], ease: [0.76, 0, 0.24, 1] }}
            onAnimationComplete={onComplete}
          >
            <defs>
              <linearGradient id="liquid-wave-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--accent))" />
              </linearGradient>
            </defs>
            <path
              d="M0,120 C240,20 480,220 720,110 C960,0 1200,200 1440,90 L1440,900 L0,900 Z"
              fill="url(#liquid-wave-grad)"
              fillOpacity="0.92"
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** 19. ZOOM THROUGH — camera dives into an aperture and comes out the other side */
export function ZoomThroughOverlay({
  active,
  label = "ENTERING WORKSPACE",
  onComplete,
}: {
  active: boolean;
  label?: string;
  onComplete?: () => void;
}) {
  const prefersReducedMotion = useReducedMotionPreference();
  if (prefersReducedMotion !== false) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[85] flex items-center justify-center bg-background/85 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 0.85, times: [0, 0.2, 0.72, 1] }}
          onAnimationComplete={onComplete}
        >
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ scale: 0.45, opacity: 0.4 }}
            animate={{ scale: [0.45, 1.08, 6.5], opacity: [0.4, 1, 0] }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="h-44 w-44 rounded-full border-2 border-primary/80 shadow-[0_0_60px_hsl(var(--primary)/0.35)]" />
            <div className="absolute h-28 w-28 rotate-45 border border-accent/80" />
            <span className="absolute font-mono text-[0.68rem] uppercase tracking-[0.22em] text-primary">
              {label}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** 20. IMPACT SHAKE — the whole frame shakes when something lands */
export function useImpactShake() {
  const prefersReducedMotion = useReducedMotionPreference();
  const [shaking, setShaking] = useState(false);

  const triggerShake = useCallback(() => {
    if (prefersReducedMotion !== false) return;
    setShaking(false);
    requestAnimationFrame(() => {
      setShaking(true);
      setTimeout(() => setShaking(false), 380);
    });
  }, [prefersReducedMotion]);

  return { shaking, triggerShake };
}
