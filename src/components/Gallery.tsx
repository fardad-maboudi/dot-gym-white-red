import { brand, gallery } from "@/lib/data";
import { SmartImage } from "./ui";
import { iconMap, Sparkle } from "./Icons";

export default function Gallery() {
  return (
    <section aria-labelledby="gallery-title" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-[12.5px] font-extrabold text-blush-ink">
              <Sparkle className="size-4" />
              از نگاه خودمان
            </span>
            <h2
              id="gallery-title"
              className="mt-3 text-[2rem] font-black leading-[1.3] tracking-[-0.02em] sm:text-[2.5rem] lg:text-[2.8rem]"
            >
              دات، از نزدیک
            </h2>
          </div>
          <p className="text-[14.5px] leading-8 text-muted">
            نور طبیعی، دستگاه‌های تمیز و فضایی که برای تمرین بانوان طراحی شده است. تصاویر واقعی باشگاه دات
            را می‌توانید در صفحهی اینستاگرام ما ببینید.
          </p>
        </div>
      </div>

      <div className="container-x relative mt-10">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.slice(0, 3).map((shot, index) => {
            const Icon = [iconMap.dumbbell, iconMap.pulse, iconMap.lotus][index];
            return (
              <figure
                key={shot.image}
                className="group relative aspect-[4/3] overflow-hidden rounded-[30px] bg-cream-deep ring-1 ring-ink/[0.05]"
              >
                <SmartImage
                  src={shot.image}
                  alt={shot.alt}
                  className="size-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
                />
                <span className="absolute end-4 top-4 grid size-11 place-items-center rounded-full bg-white/85 text-blush-deep backdrop-blur-md">
                  <Icon className="size-5" />
                </span>
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-[13px] font-extrabold text-cream">
                  {shot.caption}
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[26px] bg-white/70 p-5 ring-1 ring-ink/[0.05] sm:flex-row sm:items-center">
          <p className="text-[13px] leading-7 text-muted">
            برای دیدن عکس‌ها و ویدیوهای بیشتر، ما را در اینستاگرام دنبال کن.
          </p>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-extrabold text-cream transition-all duration-300 hover:bg-blush-deep"
          >
            <span dir="ltr" className="font-latin tracking-wide">
              @{brand.handle}
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m11 6-6 6 6 6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
