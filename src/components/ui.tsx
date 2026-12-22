import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/utils/cn";
import { Star } from "./Icons";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const btnPrimary =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-ink ps-6 pe-5 py-3.5 text-[13.5px] font-extrabold text-cream shadow-[0_20px_45px_-24px_rgba(30,28,36,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blush-ink hover:shadow-[0_26px_52px_-24px_rgba(201,97,90,0.8)] active:translate-y-0 active:scale-[0.98]";

export const btnLight =
  "group inline-flex items-center justify-center gap-2 rounded-full bg-cream ps-6 pe-5 py-3.5 text-[13.5px] font-extrabold text-ink shadow-[0_22px_48px_-26px_rgba(0,0,0,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-petal active:translate-y-0 active:scale-[0.98]";

export const btnOutlineLight =
  "inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 bg-white/5 px-6 py-3.5 text-[13.5px] font-bold text-cream transition-all duration-300 hover:border-cream/40 hover:bg-white/10";

/* ------------------------------------------------------------------ */
/*  Reveal on scroll                                                   */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  amount = 0.2,
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Image with graceful branded fallback                               */
/* ------------------------------------------------------------------ */

const FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F9DED8"/><stop offset="1" stop-color="#EADFD4"/></linearGradient></defs><rect width="600" height="750" fill="url(#g)"/><circle cx="300" cy="330" r="96" fill="none" stroke="#E17C72" stroke-width="5" opacity=".55"/><circle cx="300" cy="330" r="30" fill="#E17C72" opacity=".55"/><text x="300" y="560" font-family="Arial, sans-serif" font-size="40" fill="#1E1C24" text-anchor="middle" opacity=".55">dot</text></svg>`,
)}`;

export function SmartImage({
  src,
  alt,
  className,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [current, setCurrent] = useState(src);

  useEffect(() => setCurrent(src), [src]);

  return (
    <img
      src={current}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      draggable={false}
      onError={() => {
        if (current !== FALLBACK) setCurrent(FALLBACK);
      }}
      className={className}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Typographic bits                                                   */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[12.5px] font-extrabold",
        tone === "dark" ? "text-blush-ink" : "text-petal",
        className,
      )}
    >
      <span className="h-px w-5 rounded-full bg-current opacity-60" />
      {children}
    </span>
  );
}

/** Hand-lettered accent (Lalezar) used inside headings. */
export function Accent({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-accent text-[1.14em] font-normal leading-[1.3]",
        tone === "dark" ? "text-blush-deep" : "text-petal",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Stars({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 text-blush", className)} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="size-[15px]" />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Brand mark                                                         */
/* ------------------------------------------------------------------ */

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  return (
    <a
      href="#home"
      aria-label="دات، باشگاه تخصصی بانوان — بازگشت به بالای صفحه"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "relative grid size-10 shrink-0 place-items-center rounded-full border transition-transform duration-500 group-hover:rotate-[18deg]",
          tone === "dark" ? "border-ink/15 text-ink" : "border-cream/25 text-cream",
        )}
        aria-hidden="true"
      >
        <span className="size-2 rounded-full bg-blush" />
        <span className="absolute end-0 top-0 size-1.5 rounded-full bg-blush/60" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "flex items-baseline gap-1 font-latin text-[26px] font-extrabold leading-none tracking-[-0.05em]",
            tone === "dark" ? "text-ink" : "text-cream",
          )}
        >
          dot
          <span className="mb-[3px] inline-block size-[6px] rounded-full bg-blush" aria-hidden="true" />
        </span>
        <span
          className={cn(
            "mt-1 block font-latin text-[8px] font-semibold uppercase tracking-[0.28em]",
            tone === "dark" ? "text-muted" : "text-cream/60",
          )}
        >
          Data Driven Gym
        </span>
      </span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/*  Decorative SVG                                                 */
/* ------------------------------------------------------------------ */

export function PlusMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.4} aria-hidden="true">
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

/** "Community" motif: one big dot, two smaller dots, loosely connected. */
export function DotsCluster({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <path d="M10 29c4-9 12-15 23-19" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2.5 4" opacity=".5" />
      <circle cx="10" cy="29" r="4.5" fill="currentColor" opacity=".45" />
      <circle cx="26" cy="17" r="6" fill="currentColor" />
      <circle cx="33" cy="31" r="3" fill="currentColor" opacity=".6" />
    </svg>
  );
}

/** Hand-built olive branch — grows along a quadratic curve. */
export function OliveBranch({ className, flip = false }: { className?: string; flip?: boolean }) {
  const p0 = [24, 254];
  const p1 = [86, 150];
  const p2 = [178, 30];

  const leaves = Array.from({ length: 9 }, (_, i) => {
    const t = 0.12 + i * 0.095;
    const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0];
    const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1];
    const dx = 2 * (1 - t) * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]);
    const dy = 2 * (1 - t) * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]);
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const side = i % 2 === 0 ? 1 : -1;
    const rx = 29 - i * 1.6;
    return {
      cx: x + nx * side * rx * 0.8,
      cy: y + ny * side * rx * 0.8,
      rx,
      ry: rx * 0.34,
      angle: (Math.atan2(dy, dx) * 180) / Math.PI + side * 30,
    };
  });

  return (
    <svg
      viewBox="0 0 200 260"
      className={className}
      fill="currentColor"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d={`M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {leaves.map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.cx}
          cy={leaf.cy}
          rx={leaf.rx}
          ry={leaf.ry}
          transform={`rotate(${leaf.angle} ${leaf.cx} ${leaf.cy})`}
        />
      ))}
      <ellipse cx={p2[0]} cy={p2[1] - 4} rx={25} ry={9} transform={`rotate(-52 ${p2[0]} ${p2[1]})`} />
    </svg>
  );
}
