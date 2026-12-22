import { brand, navLinks, programs } from "@/lib/data";
import { Clock, Instagram, Pin } from "./Icons";
import { Logo } from "./ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-ink/[0.06] bg-cream">
      <div className="container-x relative z-10 py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.7fr_0.9fr_1.15fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[13px] leading-7 text-muted">
              دات؛ باشگاه تخصصی بانوان در زعفرانیه. جایی برای تمرین، دیدن دوستان و برگشتن به خودت.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام باشگاه دات"
                className="grid size-10 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/[0.06] transition duration-300 hover:bg-blush hover:text-white"
              >
                <Instagram className="size-[18px]" />
              </a>
              <span dir="ltr" className="font-latin text-[12px] font-semibold tracking-wide text-muted">
                @{brand.handle}
              </span>
            </div>
          </div>

          <nav aria-label="دسترسی سریع">
            <h3 className="text-[13px] font-extrabold">دسترسی سریع</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[12.5px] text-muted">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="transition-colors duration-300 hover:text-blush-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[13px] font-extrabold">برنامه‌ها</h3>
            <ul className="mt-4 flex flex-col gap-2.5 text-[12.5px] text-muted">
              {programs.map((program) => (
                <li key={program.id}>
                  <a href="#programs" className="transition-colors duration-300 hover:text-blush-ink">
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-extrabold">اطلاعات باشگاه</h3>
            <div className="mt-4 flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petal text-blush-deep">
                <Pin className="size-4" />
              </span>
              <p className="text-[12.5px] leading-7 text-muted">{brand.address}</p>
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
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink/[0.07] pt-6 text-[11.5px] leading-6 text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© همه‌ی حقوق برای باشگاه دات محفوظ است.</p>
          <p className="max-w-xl text-muted/80">
            این صفحه یک نمونه‌ی طراحی است؛ تصاویر از Pexels انتخاب شده‌اند و نام‌ها، تصاویر مربیان و نظرات
            نمونه‌اند.
          </p>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-1/2 z-0 -translate-x-1/2 font-latin text-[170px] font-extrabold leading-none tracking-[-0.06em] text-ink/[0.035] sm:text-[240px]"
      >
        dot
      </span>
    </footer>
  );
}
