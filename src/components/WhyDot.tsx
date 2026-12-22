import { pillars, whyItems, whyMedia } from "@/lib/data";
import { ArrowLeft, Check, Plus, Sparkle } from "./Icons";
import { btnPrimary, DotsCluster, Eyebrow, Reveal, SmartImage } from "./ui";

function PillarSymbol({ symbol }: { symbol: "plus" | "arrow" | "dot" }) {
  if (symbol === "plus") return <Plus className="size-5" />;
  if (symbol === "arrow") return <ArrowLeft className="size-5" />;
  return <DotsCluster className="size-6" />;
}

export default function WhyDot({ onJoin }: { onJoin: () => void }) {
  return (
    <section id="why" aria-labelledby="why-title" className="relative py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-ink/[0.07] to-transparent"
      />

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16">
          {/* media — first in RTL, so it sits on the right on desktop */}
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto w-full max-w-[520px] pb-14 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -top-8 end-[-6%] z-0 hidden size-48 rounded-full border border-dashed border-blush/30 lg:block"
              />
              <div
                aria-hidden="true"
                className="dots-pattern absolute -bottom-2 end-[10%] z-0 size-40 text-blush/30 [mask-image:radial-gradient(circle,#000,transparent_72%)]"
              />

              <div className="relative z-10 ms-auto w-[88%] overflow-hidden rounded-[40px] ring-1 ring-ink/[0.05] shadow-[0_50px_90px_-52px_rgba(46,26,28,0.55)]">
                <SmartImage
                  src={whyMedia.main.src}
                  alt={whyMedia.main.alt}
                  className="aspect-[4/3.35] w-full object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <span className="glass absolute bottom-4 end-4 rounded-full px-3.5 py-2 text-[11px] font-bold text-ink">
                  سالن دات · زعفرانیه
                </span>
              </div>

              <div className="absolute bottom-0 start-0 z-20 w-[46%] max-w-[220px] overflow-hidden rounded-[30px] ring-[8px] ring-cream shadow-[0_36px_70px_-38px_rgba(46,26,28,0.6)]">
                <SmartImage
                  src={whyMedia.detail.src}
                  alt={whyMedia.detail.alt}
                  className="aspect-square w-full object-cover"
                />
              </div>

              <div className="absolute bottom-5 end-[4%] z-30 hidden animate-float sm:block">
                <div className="flex items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-3 ring-1 ring-ink/[0.06] shadow-soft backdrop-blur-xl">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                    <Sparkle className="size-4" />
                  </span>
                  <span className="text-[11.5px] font-extrabold leading-5">
                    برنامه‌ی هوشمند
                    <span className="block text-[10px] font-medium text-muted">مبتنی بر داده‌های تو</span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* copy */}
          <Reveal delay={0.1} className="order-1 lg:order-2">
            <Eyebrow>چرا دات؟</Eyebrow>
            <h2
              id="why-title"
              className="mt-4 text-[2rem] font-black leading-[1.35] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.75rem]"
            >
              جایی بین خانه و کار،
              <span className="block font-accent text-[1.16em] font-normal leading-[1.3] text-blush-deep">
                مکان سوم تو.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-[14.5px] leading-8 text-muted">
              دات را برای این ساختیم که جایی داشته باشی برای تمرین، دیدن دوستان و برگشتن به خودت؛ جایی که
              هر روز دوست داری برگردی. اینجا هر عضو یک «نقطه» است و نقطه‌ها کنار هم یک جامعه می‌سازند.
            </p>

            <ul className="mt-7 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
              {whyItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[13.5px] font-bold leading-7">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                    <Check className="size-3.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {pillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={0.08 * index} className="h-full">
                  <div className="group h-full rounded-[24px] bg-white/75 p-4 ring-1 ring-ink/[0.05] transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                    <span className="grid size-11 place-items-center rounded-full bg-petal text-blush-deep transition-all duration-500 group-hover:rotate-6 group-hover:bg-blush group-hover:text-white">
                      <PillarSymbol symbol={pillar.symbol} />
                    </span>
                    <p className="mt-3.5 text-[14.5px] font-extrabold">
                      {pillar.title}{" "}
                      <span className="font-latin text-[10.5px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {pillar.en}
                      </span>
                    </p>
                    <p className="mt-1 text-[11.5px] leading-6 text-muted">{pillar.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-start">
              <button type="button" onClick={onJoin} className={btnPrimary}>
                رزرو جلسه‌ی آشنایی
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              </button>
              <p className="font-accent text-[20px] leading-[1.5] text-ink/70">از یک نقطه، تا یک جامعه.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
