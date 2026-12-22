import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { testimonials } from "@/lib/data";
import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowRight, Quote } from "./Icons";
import { Accent, EASE, Eyebrow, Reveal, SmartImage, Stars } from "./ui";

const AUTOPLAY_MS = 7000;

export default function Voices() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const total = testimonials.length;

  const go = useCallback(
    (step: number) => setIndex((current) => (current + step + total) % total),
    [total],
  );

  useEffect(() => {
    if (reduce || paused) return;
    const timer = window.setTimeout(() => go(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [go, index, paused, reduce]);

  const active = testimonials[index];

  return (
    <section id="voices" aria-labelledby="voices-title" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute start-[-10%] top-1/3 z-0 size-[440px] rounded-full bg-[radial-gradient(circle_at_center,#FBE7E2_0%,rgba(251,231,226,0)_70%)]"
      />

      <div className="container-x relative">
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <Eyebrow>تجربه‌ی اعضا</Eyebrow>
            <h2
              id="voices-title"
              className="mt-4 text-[2rem] font-black leading-[1.35] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.8rem]"
            >
              حرف‌هایی که <Accent>انگیزه می‌دن</Accent>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-[13.5px] leading-7 text-muted">
              چند روایت از بانوانی که مسیرشان را در دات پیدا کردند.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div
            role="region"
            aria-roledescription="کاروسل"
            aria-label="نظرات اعضای دات"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                go(1);
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                go(-1);
              }
            }}
            className="relative overflow-hidden rounded-[40px] bg-white ring-1 ring-ink/[0.05] shadow-[0_44px_90px_-56px_rgba(46,26,28,0.5)]"
          >
            <div className="grid md:grid-cols-[280px_1fr] lg:grid-cols-[330px_1fr]">
              {/* media column (desktop) */}
              <div className="relative order-2 hidden min-h-[420px] md:order-1 md:block">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.image}
                    initial={reduce ? false : { opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <SmartImage src={active.image} alt={active.alt} className="size-full object-cover" />
                  </motion.div>
                </AnimatePresence>
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                <div aria-hidden="true" className="absolute inset-0 bg-blush/10 mix-blend-multiply" />
                <p className="absolute inset-x-5 bottom-6 font-accent text-[24px] leading-[1.5] text-cream drop-shadow-[0_2px_12px_rgba(30,28,36,0.65)]">
                  دات، مکان سوم من.
                </p>
              </div>

              {/* quote column */}
              <div className="order-1 flex flex-col justify-between p-6 sm:p-8 md:order-2 lg:p-11">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <Stars />
                    <span dir="ltr" className="font-latin text-[11px] font-semibold tracking-[0.25em] text-muted">
                      {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                    </span>
                  </div>

                  <Quote className="mt-5 hidden size-9 text-blush/35 sm:block" />

                  <div className="relative mt-2 min-h-[210px] sm:min-h-[185px] lg:min-h-[175px]">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.figure
                        key={index}
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -14 }}
                        transition={{ duration: 0.45, ease: EASE }}
                      >
                        <blockquote className="text-[15.5px] leading-9 text-ink/85 sm:text-[17px] sm:leading-10 lg:text-[19px] lg:leading-[2.1]">
                          «{active.quote}»
                        </blockquote>
                        <figcaption className="mt-6 flex items-center gap-3">
                          <SmartImage
                            eager
                            src={active.image}
                            alt=""
                            className="size-11 rounded-full object-cover ring-2 ring-petal md:hidden"
                          />
                          <span>
                            <span className="block text-[14px] font-extrabold">{active.name}</span>
                            <span className="mt-0.5 block text-[11.5px] text-muted">{active.meta}</span>
                          </span>
                        </figcaption>
                      </motion.figure>
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-7 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="نظر قبلی"
                    className="grid size-11 place-items-center rounded-full bg-cream text-ink ring-1 ring-ink/[0.06] transition duration-300 hover:bg-ink hover:text-cream"
                  >
                    <ArrowRight className="size-[18px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="نظر بعدی"
                    className="grid size-11 place-items-center rounded-full bg-ink text-cream transition duration-300 hover:bg-blush-deep"
                  >
                    <ArrowLeft className="size-[18px]" />
                  </button>

                  <div className="ms-auto flex items-center gap-2">
                    {testimonials.map((item, i) => (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`نمایش نظر ${i + 1}: ${item.name}`}
                        aria-current={i === index ? "true" : undefined}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-500",
                          i === index ? "w-7 bg-blush" : "w-1.5 bg-ink/15 hover:bg-blush/50",
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
