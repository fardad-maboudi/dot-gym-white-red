import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { iconMap, ArrowLeft, Clock, Sparkle } from "./Icons";
import { programFilters, programs } from "@/lib/data";
import { cn } from "@/utils/cn";
import { Accent, btnLight, EASE, Eyebrow, PlusMark, Reveal, SmartImage } from "./ui";

type Filter = (typeof programFilters)[number];

export default function Programs({ onJoin }: { onJoin: (plan?: string) => void }) {
  const [filter, setFilter] = useState<Filter>("همه");
  const list = useMemo(
    () => (filter === "همه" ? programs : programs.filter((program) => program.group === filter)),
    [filter],
  );

  return (
    <section id="programs" aria-labelledby="programs-title" className="relative py-20 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute end-4 top-16 z-0 hidden lg:block">
        <div className="relative size-28 text-blush/25">
          <PlusMark className="absolute end-0 top-0 size-9" />
          <PlusMark className="absolute bottom-2 start-2 size-6" />
          <PlusMark className="absolute bottom-0 end-8 size-4 opacity-70" />
        </div>
      </div>

      <div className="container-x relative">
        <div className="mb-10 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-xl">
            <Eyebrow>برنامه‌های دات</Eyebrow>
            <h2
              id="programs-title"
              className="mt-4 text-[2rem] font-black leading-[1.35] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.8rem]"
            >
              برنامه‌ی خودت رو <Accent>انتخاب کن</Accent>
            </h2>
            <p className="mt-4 max-w-md text-[14.5px] leading-8 text-muted">
              از قدرت گرفتن تا آرام گرفتن؛ هر مسیری که انتخاب کنی، یک برنامه‌ی مشخص و یک مربی همراه داری.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div
              role="group"
              aria-label="فیلتر برنامه‌ها"
              className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            >
              {programFilters.map((item) => {
                const isActive = filter === item;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setFilter(item)}
                    className={cn(
                      "shrink-0 rounded-full px-4 py-2 text-[12.5px] font-bold transition-all duration-300",
                      isActive
                        ? "bg-ink text-cream shadow-[0_16px_34px_-22px_rgba(30,28,36,0.9)]"
                        : "bg-white/70 text-ink/70 ring-1 ring-ink/[0.07] hover:bg-petal-soft hover:text-blush-ink",
                    )}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {list.map((program) => {
              const Icon = iconMap[program.icon];
              return (
                <motion.article
                  key={program.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="group relative flex flex-col overflow-hidden rounded-[30px] bg-white ring-1 ring-ink/[0.05] shadow-[0_28px_60px_-44px_rgba(46,26,28,0.45)] transition-[translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_46px_84px_-42px_rgba(201,97,90,0.5)]"
                >
                  <div className="relative">
                    <div className="relative aspect-[4/4.5] overflow-hidden rounded-t-[30px]">
                      <SmartImage
                        src={program.image}
                        alt={program.alt}
                        className="size-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      <span className="absolute end-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-bold text-ink backdrop-blur-md">
                        <Clock className="size-3.5 text-blush-deep" />
                        {program.duration}
                      </span>
                      <span className="absolute bottom-4 start-5 text-[11px] font-bold tracking-wide text-white/85">
                        {program.group}
                      </span>
                    </div>

                    <span className="absolute -bottom-7 start-6 z-10 grid size-14 place-items-center rounded-full bg-petal text-blush-deep ring-4 ring-white transition-all duration-500 group-hover:rotate-6 group-hover:bg-blush group-hover:text-white">
                      <Icon className="size-6" />
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-6 pb-6 pt-11">
                    <h3 className="text-xl font-extrabold tracking-[-0.01em]">{program.title}</h3>
                    <p className="mt-2.5 flex-1 text-[13.5px] leading-7 text-muted">{program.desc}</p>

                    <button
                      type="button"
                      onClick={() => onJoin(program.title)}
                      className="group/btn mt-5 inline-flex items-center justify-between gap-3 rounded-full bg-cream ps-5 pe-2 py-2 text-[13px] font-bold text-ink transition-colors duration-300 hover:bg-ink hover:text-cream"
                    >
                      انتخاب این برنامه
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-blush-deep transition-all duration-300 group-hover/btn:bg-blush group-hover/btn:text-white">
                        <ArrowLeft className="size-4 transition-transform duration-300 group-hover/btn:-translate-x-0.5" />
                      </span>
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>

          <Reveal delay={0.08} className="h-full">
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-[30px] bg-ink p-7 text-cream shadow-[0_36px_80px_-46px_rgba(30,28,36,0.9)]">
              <div aria-hidden="true" className="pointer-events-none absolute -top-16 -start-10 size-52 rounded-full bg-blush/25 blur-3xl" />
              <div aria-hidden="true" className="dots-pattern absolute inset-0 text-cream/10 [mask-image:radial-gradient(circle_at_top_left,#000,transparent_65%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 -end-6 size-32 rounded-full border border-cream/10" />

              <div className="relative">
                <span className="grid size-12 place-items-center rounded-full bg-blush/20 text-blush">
                  <Sparkle className="size-5" />
                </span>
                <h3 className="mt-6 text-[1.6rem] font-black leading-[1.45]">
                  نمی‌دونی از کجا <Accent tone="light">شروع کنی</Accent>؟
                </h3>
                <p className="mt-3 max-w-xs text-[13px] leading-7 text-cream/65">
                  یک جلسه‌ی آشنایی بگیر؛ سطح و هدفت را می‌بینیم و بهترین مسیر را با هم انتخاب می‌کنیم.
                </p>
              </div>

              <button type="button" onClick={() => onJoin("هنوز مطمئن نیستم")} className={cn(btnLight, "relative mt-6 w-fit ps-5 pe-2.5 !py-2.5 text-[12.5px]")}>
                رزرو جلسه‌ی آشنایی
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-blush text-white">
                  <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                </span>
              </button>
            </div>
          </Reveal>
        </motion.div>
      </div>
    </section>
  );
}
