import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { features, heroImage, memberAvatars } from "@/lib/data";
import { iconMap, ArrowDown, ArrowLeft, Heart, Pin, Sparkle } from "./Icons";
import { btnPrimary, EASE, OliveBranch, PlusMark, Reveal, SmartImage } from "./ui";

export default function Hero({ onJoin }: { onJoin: () => void }) {
  const heroRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yCopy = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.45]);

  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: EASE },
  });

  return (
    <section id="home" ref={heroRef} className="relative overflow-hidden pb-10 pt-32 sm:pt-36 lg:pb-16 lg:pt-44">
      <HeroBackdrop />

      <div className="container-x relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
          {/* copy */}
          <motion.div
            style={reduce ? undefined : { y: yCopy, opacity: copyOpacity }}
            className="relative z-10 text-center lg:text-start"
          >
            <motion.span
              {...enter(0.04)}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/70 px-4 py-2 text-[12px] font-bold text-ink/80 ring-1 ring-ink/[0.06] backdrop-blur-sm sm:text-[12.5px]"
            >
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blush opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-blush" />
              </span>
              باشگاه تخصصی بانوان · زعفرانیه
            </motion.span>

            <motion.p
              {...enter(0.1)}
              className="mt-6 font-accent text-[26px] leading-[1.5] text-blush-deep sm:text-[30px]"
            >
              قوی‌تر. سالم‌تر. شادتر.
            </motion.p>

            <motion.h1
              {...enter(0.16)}
              className="mt-1 text-[2.35rem] font-black leading-[1.3] tracking-[-0.02em] text-ink sm:text-[3rem] lg:text-[3.5rem] xl:text-[3.9rem]"
            >
              <span className="block">سفر تناسب اندامت</span>
              <span className="mt-1 block font-accent text-[1.14em] font-normal leading-[1.3] text-blush-deep">
                از همین‌جا شروع می‌شه
              </span>
            </motion.h1>

            <motion.div {...enter(0.22)} aria-hidden="true" className="mx-auto mt-1 h-3 w-[58%] max-w-[300px] text-blush/70 lg:mx-0">
              <svg viewBox="0 0 320 22" className="h-full w-full" fill="none">
                <path d="M4 14C56 4 144 2 214 8c34 3 68 6 102 2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                <path d="M236 19c18-4 42-6 70-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".55" />
              </svg>
            </motion.div>

            <motion.p
              {...enter(0.28)}
              className="mx-auto mt-6 max-w-lg text-[14.5px] leading-8 text-muted sm:text-[15px] lg:mx-0"
            >
              دات یک باشگاه تخصصی بانوان در زعفرانیه است؛ با دستگاه‌های هوشمند، برنامه‌ی تمرینی
              اختصاصی و فضایی که دوست داری هر روز برگردی.
            </motion.p>

            <motion.div
              {...enter(0.34)}
              className="mt-7 flex flex-col items-center gap-2 sm:flex-row sm:justify-center lg:justify-start"
            >
              <button type="button" onClick={onJoin} className={btnPrimary}>
                شروع کن
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              </button>

              <a
                href="#programs"
                className="group inline-flex items-center gap-3 rounded-full py-2 pe-5 ps-2 text-[13.5px] font-extrabold text-ink transition-colors duration-300 hover:text-blush-ink"
              >
                <span className="grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_16px_35px_-22px_rgba(46,26,28,0.5)] ring-1 ring-ink/[0.06] transition duration-300 group-hover:bg-blush group-hover:text-white group-hover:ring-blush">
                  <ArrowDown className="size-[18px] transition-transform duration-300 group-hover:translate-y-0.5" />
                </span>
                برنامه‌ها را ببین
              </a>
            </motion.div>

            <motion.div
              {...enter(0.4)}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2">
                {memberAvatars.map((avatar) => (
                  <SmartImage
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    className="size-9 rounded-full object-cover ring-2 ring-cream"
                  />
                ))}
              </div>
              <p className="text-center text-[12.5px] leading-6 text-muted sm:text-start">
                جامعه‌ای از «دات»ها؛{" "}
                <span className="font-bold text-ink/80">هر روز پرانرژی‌تر از دیروز.</span>
              </p>
            </motion.div>
          </motion.div>

          {/* visual */}
          <div className="relative mx-auto w-full max-w-[440px] lg:max-w-[500px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[46%] z-0 aspect-square w-[104%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#FBE3DD_0%,#F6CEC6_42%,rgba(246,206,198,0)_70%)] blur-[6px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[40%] z-0 aspect-square w-[86%] -translate-x-1/2 -translate-y-1/2 animate-turn rounded-full border border-dashed border-blush/30"
            >
              <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-blush/60" />
            </div>

            <PlusMark className="absolute -top-2 end-[12%] z-10 size-8 animate-float-slow text-blush/40" />
            <PlusMark className="absolute bottom-[20%] start-[-2%] z-10 size-5 animate-float text-blush/30" />
            <Sparkle className="absolute end-[5%] top-[22%] z-10 hidden size-7 animate-float-slow text-blush/50 sm:block" />
            <OliveBranch className="absolute -bottom-10 -start-4 z-0 w-36 text-sage/55 sm:w-44 lg:-start-12 lg:w-52" />

            <motion.div style={reduce ? undefined : { y: yImage }} className="relative z-10 mx-auto w-[82%] sm:w-[76%]">
              <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[46px] ring-[10px] ring-cream shadow-[0_50px_90px_-48px_rgba(46,26,28,0.65)]">
                <SmartImage
                  eager
                  src={heroImage.src}
                  alt={heroImage.alt}
                  className="aspect-[4/5.1] w-full object-cover object-[50%_18%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[40%] bg-gradient-to-b from-ink/60 via-ink/25 to-transparent"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-blush/5" />
                <div className="absolute inset-x-4 bottom-5 flex justify-center">
                  <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-extrabold text-ink shadow-[0_18px_40px_-24px_rgba(46,26,28,0.7)]">
                    <Pin className="size-3.5 text-blush-deep" />
                    زعفرانیه · مخصوص بانوان
                  </span>
                </div>
              </div>
            </motion.div>

            {/* today's plan card */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.7, ease: EASE }}
              className="absolute start-0 top-4 z-20 w-[172px] sm:top-8 sm:w-[208px]"
            >
              <div className="animate-float rounded-[24px] bg-white/90 p-3.5 shadow-[0_34px_70px_-38px_rgba(46,26,28,0.6)] ring-1 ring-ink/[0.05] backdrop-blur-xl sm:p-4">
                <div className="flex items-center gap-2">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                    <Sparkle className="size-4" />
                  </span>
                  <span className="text-[11.5px] font-extrabold leading-5">
                    برنامه‌ی امروزت
                    <span className="block text-[10px] font-medium text-muted">شخصی‌سازی‌شده با AI</span>
                  </span>
                </div>
                <ul className="mt-3 flex flex-col gap-2 text-[11px] leading-5 text-ink/75">
                  {["گرم‌کردن · ۱۰ دقیقه", "قدرت · ۳ حرکت", "هوازی · ۱۵ دقیقه"].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="size-1.5 shrink-0 rounded-full bg-blush" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* hand-lettered accent, placed in the clear sky above the photo */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -10, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ delay: 0.66, duration: 0.7, ease: EASE }}
              aria-hidden="true"
              className="pointer-events-none absolute left-[11%] top-[13%] z-20 w-[38%] text-center sm:left-[20%] sm:top-[15%]"
            >
              <span className="block font-accent text-[21px] leading-[1.5] text-white drop-shadow-[0_3px_16px_rgba(20,15,20,0.75)] sm:text-[25px]">
                بدون محدودیت
              </span>
              <svg aria-hidden="true" viewBox="0 0 120 16" className="mx-auto mt-0.5 h-3 w-20 text-petal drop-shadow-[0_2px_8px_rgba(20,15,20,0.5)] sm:w-24" fill="none">
                <path d="M4 10C28 4 58 3 84 7c10 1.6 20 3.4 32 3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <Heart className="mx-auto mt-0.5 size-4 text-petal drop-shadow-[0_2px_8px_rgba(20,15,20,0.5)]" />
            </motion.div>
          </div>
        </div>

        <FeaturesStrip />
      </div>
    </section>
  );
}

function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-44 end-[-14%] size-[620px] rounded-full bg-[radial-gradient(circle_at_center,#F9DED8_0%,rgba(249,222,216,0)_68%)]" />
      <div className="absolute start-[-16%] top-16 size-[440px] rounded-full bg-[radial-gradient(circle_at_center,#FCEDEA_0%,rgba(252,237,234,0)_70%)]" />
      <div className="dots-pattern absolute inset-x-0 top-0 h-72 text-blush/25 [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
      <div className="absolute bottom-0 start-[8%] h-40 w-px bg-gradient-to-b from-transparent to-blush/25" />
    </div>
  );
}

function FeaturesStrip() {
  return (
    <div className="relative z-10 mt-16 lg:mt-20">
      <div className="rounded-[32px] bg-white/80 p-2.5 shadow-[0_44px_90px_-56px_rgba(46,26,28,0.55)] ring-1 ring-ink/[0.05] backdrop-blur-md sm:p-3.5">
        <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <Reveal key={feature.title} delay={0.06 * index} className="h-full">
                <div className="group flex h-full items-center gap-3.5 rounded-[26px] px-3.5 py-4 transition-colors duration-500 hover:bg-petal-soft sm:px-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-petal text-blush-deep transition-all duration-500 group-hover:rotate-6 group-hover:bg-blush group-hover:text-white">
                    <Icon className="size-[22px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-extrabold leading-6 sm:text-[14px]">
                      {feature.title}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] leading-5 text-muted">{feature.desc}</span>
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
