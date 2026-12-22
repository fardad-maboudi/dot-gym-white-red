import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Stroke({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ArrowLeft = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </Stroke>
);

export const ArrowRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </Stroke>
);

export const ArrowUpRight = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </Stroke>
);

export const ArrowUp = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </Stroke>
);

export const ArrowDown = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 5v14" />
    <path d="m6 13 6 6 6-6" />
  </Stroke>
);

export const ChevronDown = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m6 9 6 6 6-6" />
  </Stroke>
);

export const Check = (p: IconProps) => (
  <Stroke {...p} strokeWidth={2.2}>
    <path d="m4.5 12.5 4.5 4.5L19.5 6.5" />
  </Stroke>
);

export const Plus = (p: IconProps) => (
  <Stroke {...p} strokeWidth={2}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Stroke>
);

export const Close = (p: IconProps) => (
  <Stroke {...p} strokeWidth={1.9}>
    <path d="m6 6 12 12" />
    <path d="M18 6 6 18" />
  </Stroke>
);

export const Menu = (p: IconProps) => (
  <Stroke {...p} strokeWidth={1.9}>
    <path d="M4 7h16" />
    <path d="M4 12h16" />
    <path d="M4 17h10" />
  </Stroke>
);

export const Dumbbell = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M6.5 6.5v11" />
    <path d="M3.5 9v6" />
    <path d="M17.5 6.5v11" />
    <path d="M20.5 9v6" />
    <path d="M6.5 12h11" />
  </Stroke>
);

export const Sparkle = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 3.2 13.9 8.3 19 10.2 13.9 12.1 12 17.2 10.1 12.1 5 10.2 10.1 8.3 12 3.2Z" />
    <path d="m18.6 15.4.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
  </Stroke>
);

export const Lotus = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 4.2c1.9 2.1 2.9 4.5 2.9 7.2 0 2.9-1 5.6-2.9 8.8-1.9-3.2-2.9-5.9-2.9-8.8 0-2.7 1-5.1 2.9-7.2Z" />
    <path d="M12 20.2c-3.4 0-6.1-2.1-6.1-4.9 0-.9.3-1.8.8-2.5 1 .9 2.1 1.6 3.4 2" />
    <path d="M12 20.2c3.4 0 6.1-2.1 6.1-4.9 0-.9-.3-1.8-.8-2.5-1 .9-2.1 1.6-3.4 2" />
  </Stroke>
);

export const Bolt = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M13.2 2.5 5.5 13.4h5l-1 8.1 8-11.2h-5l.7-7.8Z" />
  </Stroke>
);

export const HeartPulse = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 20.6 4.9 13.5a4.9 4.9 0 0 1 6.9-6.9l.2.2.2-.2a4.9 4.9 0 0 1 6.9 6.9L12 20.6Z" />
    <path d="M7.4 12.3h2.5L11.3 9.5l2 5 1.4-2.2h1.9" />
  </Stroke>
);

export const Heart = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 20.4 5 13.4a4.7 4.7 0 0 1 6.7-6.7l.3.3.3-.3a4.7 4.7 0 0 1 6.7 6.7L12 20.4Z" />
  </Stroke>
);

export const Users = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M15.5 19.5V18a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1.5" />
    <path d="M8.8 10.5a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6Z" />
    <path d="M22 19.5V18a4 4 0 0 0-3-3.8" />
    <path d="M16.2 4a3.3 3.3 0 0 1 0 6.5" />
  </Stroke>
);

export const TrendUp = (p: IconProps) => (
  <Stroke {...p}>
    <path d="m3.5 16.5 5.5-5.5 4 4 7.5-7.5" />
    <path d="M15 7.5h5.5V13" />
  </Stroke>
);

export const Pin = (p: IconProps) => (
  <Stroke {...p}>
    <path d="M12 21.2s7-5.9 7-11.2a7 7 0 1 0-14 0c0 5.3 7 11.2 7 11.2Z" />
    <circle cx="12" cy="10" r="2.5" />
  </Stroke>
);

export const Clock = (p: IconProps) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.4V12l3 1.9" />
  </Stroke>
);

export const Instagram = (p: IconProps) => (
  <Stroke {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.9" />
    <path d="M17.2 6.9h.01" strokeWidth={2.4} />
  </Stroke>
);

export const Star = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="m12 3.4 2.62 5.3 5.85.85-4.23 4.13 1 5.83L12 16.75l-5.24 2.76 1-5.83L3.53 9.55l5.85-.85L12 3.4Z" />
  </svg>
);

export const Quote = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M9.8 5.6C6.6 7.2 4.9 9.9 4.9 13.6v4.8h6V12.5H8.3c.1-1.9.9-3.2 2.7-4.1l-1.2-2.8Zm9.3 0c-3.2 1.6-4.9 4.3-4.9 8v4.8h6V12.5h-2.6c.1-1.9.9-3.2 2.7-4.1l-1.2-2.8Z" />
  </svg>
);

export const iconMap = {
  dumbbell: Dumbbell,
  sparkle: Sparkle,
  lotus: Lotus,
  bolt: Bolt,
  pulse: HeartPulse,
  heart: Heart,
  users: Users,
  trend: TrendUp,
} as const;

export type IconKey = keyof typeof iconMap;
