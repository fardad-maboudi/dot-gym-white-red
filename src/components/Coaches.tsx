import { coaches } from "@/lib/data";
import { Accent, Eyebrow, Reveal, SmartImage } from "./ui";

export default function Coaches() {
  return (
    <section id="coaches" aria-labelledby="coaches-title" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <Reveal className="mx-auto mb-11 max-w-2xl text-center">
          <Eyebrow>تیم تمرین</Eyebrow>
          <h2
            id="coaches-title"
            className="mt-4 text-[2rem] font-black leading-[1.4] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.8rem]"
          >
            کنارت می‌مانند تا <Accent>بهترین خودت</Accent> باشی
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[14.5px] leading-8 text-muted">
            مربیان دات برنامه را از صفر برای تو می‌چینند؛ با تمرکز بر تکنیک، انگیزه و نتیجه‌ی ماندگار.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {coaches.map((coach, index) => (
            <Reveal key={coach.name} delay={0.07 * index} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-[28px] bg-white ring-1 ring-ink/[0.05] shadow-[0_28px_60px_-44px_rgba(46,26,28,0.45)] transition-[translate,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_-44px_rgba(46,26,28,0.55)]">
                <div className="relative aspect-[3/4.05] overflow-hidden">
                  <SmartImage
                    src={coach.image}
                    alt={coach.alt}
                    className="size-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
                  />
                  <span className="glass absolute start-4 top-4 rounded-full px-3 py-1.5 text-[10.5px] font-extrabold text-ink">
                    {coach.tag}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <h3 className="text-[19px] font-extrabold leading-7 text-cream">{coach.name}</h3>
                    <p className="mt-0.5 text-[11.5px] font-medium leading-5 text-petal">{coach.role}</p>

                    {/* extra note revealed on hover / focus-within */}
                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] lg:grid-rows-[0fr] lg:group-hover:grid-rows-[1fr] lg:group-focus-within:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="pt-2.5 text-[11.5px] leading-6 text-cream/80">{coach.note}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
