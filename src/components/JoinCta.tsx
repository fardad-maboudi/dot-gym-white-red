import type { MouseEvent } from "react";
import { brand, img } from "@/lib/data";
import { ArrowLeft, Sparkle } from "./Icons";
import { btnLight, SmartImage } from "./ui";

export default function JoinCta({ onJoin }: { onJoin: () => void }) {
  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    element.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    element.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <section aria-labelledby="cta-title" className="py-10 sm:py-14 lg:py-16">
      <div className="container-x">
        <div
          onMouseMove={handleMove}
          className="relative overflow-hidden rounded-[44px] bg-gradient-to-bl from-[#2a2430] via-ink to-ink p-8 text-cream shadow-[0_50px_100px_-50px_rgba(46,26,28,0.7)] sm:p-12 lg:p-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 size-[420px] rounded-full bg-blush/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 start-[10%] size-[380px] rounded-full border border-blush/20"
          />
          <div
            aria-hidden="true"
            className="absolute start-8 top-8 grid grid-cols-3 gap-3 opacity-30"
          >
            {Array.from({ length: 9 }).map((_, i) => (
              <span key={i} className="size-1.5 rounded-full bg-blush" />
            ))}
          </div>

          <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 text-[12.5px] font-extrabold text-blush">
                <span className="h-px w-5 rounded-full bg-current opacity-70" />
                اولین قدم
              </span>
              <h2
                id="cta-title"
                className="mt-4 text-[2rem] font-black leading-[1.35] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.9rem]"
              >
                امروز، اولین
                <span className="block font-accent text-[1.18em] font-normal leading-[1.3] text-blush">
                  نقطه‌ات باش.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-[14.5px] leading-8 text-cream/70">
                عضویت در دات با یک جلسه‌ی آشنایی شروع می‌شود؛ سطح و هدفت را می‌بینیم، برنامه‌ات را
                می‌چینیم و از همان روز اول کنارت هستیم.
              </p>

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={onJoin} className={btnLight}>
                  رزرو جلسه‌ی آشنایی
                  <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                </button>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-6 py-3.5 text-[13.5px] font-bold text-cream transition-all duration-300 hover:border-cream/45 hover:bg-white/5"
                >
                  گفت‌وگو در اینستاگرام
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-cream/60">
                <span className="inline-flex items-center gap-2">
                  <Sparkle className="size-4 text-blush" />
                  {brand.address}
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[330px] lg:max-w-[360px]">
              <div
                aria-hidden="true"
                className="absolute -top-6 end-[-8%] size-36 rounded-full border border-dashed border-blush/30"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-10 start-[-10%] size-40 rounded-full bg-blush/20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[40px] ring-[10px] ring-cream/10 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]">
                <SmartImage
                  src={img(6454043, 760, 900)}
                  alt="بانویی در حال تمرین تعادل با توپ در استودیوی روشن"
                  className="aspect-[4/4.4] w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-5">
                  <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-extrabold text-ink">
                    <span className="size-1.5 rounded-full bg-blush" aria-hidden="true" />
                    برنامه‌ی تو، از همان روز اول
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
