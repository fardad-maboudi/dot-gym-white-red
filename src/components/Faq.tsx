import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { brand, faq } from "@/lib/data";
import { cn } from "@/utils/cn";
import { ArrowLeft, ArrowUpRight, Clock, Instagram, Pin, Plus } from "./Icons";
import { Eyebrow, Reveal } from "./ui";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
          <Reveal className="order-1">
            <Eyebrow>راهنمای سریع</Eyebrow>
            <h2
              id="faq-title"
              className="mt-4 text-[2rem] font-black leading-[1.35] tracking-[-0.02em] sm:text-[2.35rem] lg:text-[2.55rem]"
            >
              هر چیزی که
              <span className="block font-accent text-[1.16em] font-normal leading-[1.3] text-blush-deep">
                باید بدانی
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-[14px] leading-8 text-muted">
              اگر جوابت را اینجا پیدا نکردی، در اینستاگرام دات پیام بده؛ خودمان راهنمایی‌ات می‌کنیم.
            </p>

            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-extrabold text-ink ring-1 ring-ink/[0.06] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
            >
              <Instagram className="size-[18px] text-blush-deep transition-colors duration-300 group-hover:text-petal" />
              پیام در اینستاگرام
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <div className="mt-8 hidden rounded-[28px] bg-white/70 p-5 ring-1 ring-ink/[0.05] lg:block">
              <div className="flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                  <Pin className="size-4" />
                </span>
                <p className="text-[12.5px] font-bold leading-7">{brand.address}</p>
              </div>
              <div className="mt-4 flex items-start gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                  <Clock className="size-4" />
                </span>
                <div className="text-[12.5px] leading-7 text-muted">
                  {brand.hours.map((row) => (
                    <p key={row.days}>
                      <span className="font-bold text-ink/80">{row.days}:</span> {row.time}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-2 flex flex-col gap-3">
            {faq.map((item, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={item.q}
                  className={cn(
                    "overflow-hidden rounded-[26px] bg-white ring-1 transition-[box-shadow,border-color] duration-500",
                    isOpen
                      ? "ring-blush/30 shadow-[0_30px_60px_-48px_rgba(201,97,90,0.6)]"
                      : "ring-ink/[0.05]",
                  )}
                >
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => setOpen(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-start sm:px-6"
                    >
                      <span className="text-[14.5px] font-extrabold leading-7 sm:text-[15.5px]">{item.q}</span>
                      <span
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full transition-all duration-500",
                          isOpen ? "rotate-45 bg-blush text-white" : "bg-petal-soft text-blush-deep",
                        )}
                        aria-hidden="true"
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-button-${index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-6 text-[13px] leading-8 text-muted sm:px-6 sm:text-[13.5px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            <div className="mt-2 flex items-center gap-2 px-2 text-[12px] text-muted lg:hidden">
              <ArrowLeft className="size-4 shrink-0 text-blush" />
              برای هماهنگی سریع‌تر، از فرم «شروع کن» استفاده کن.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
