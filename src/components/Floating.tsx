import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { cn } from "@/utils/cn";
import { useScrolled } from "@/lib/hooks";
import { ArrowLeft, ArrowUp } from "./Icons";

/** Thin reading-progress bar pinned to the top of the page. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-right bg-gradient-to-l from-blush via-blush to-blush-deep"
    />
  );
}

/** Desktop-only "back to top" control. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="بازگشت به بالای صفحه"
      className={cn(
        "fixed bottom-7 end-7 z-40 hidden size-12 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/[0.08] shadow-[0_22px_50px_-28px_rgba(46,26,28,0.7)] transition-all duration-500 hover:bg-ink hover:text-cream lg:grid",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  );
}

/** Sticky call-to-action bar on small screens. */
export function MobileBar({ onJoin }: { onJoin: () => void }) {
  const visible = useScrolled(560);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 px-3 transition-all duration-500 lg:hidden",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-center justify-between gap-3 rounded-[24px] bg-ink/95 p-2 ps-4 text-cream shadow-[0_-10px_40px_-22px_rgba(30,28,36,0.7)] ring-1 ring-cream/10 backdrop-blur-xl">
        <span className="text-[12px] font-bold leading-5">
          اولین قدمت را بردار
          <span className="block text-[10.5px] font-medium text-cream/55">دات · زعفرانیه</span>
        </span>
        <button
          type="button"
          onClick={onJoin}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-[16px] bg-blush-ink px-4 py-3 text-[12.5px] font-extrabold text-white transition duration-300 hover:bg-[#9a443e] active:scale-[0.97]"
        >
          شروع کن
          <ArrowLeft className="size-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
