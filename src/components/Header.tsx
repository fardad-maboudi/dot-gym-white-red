import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { brand, navLinks } from "@/lib/data";
import { useEscape, useLockBodyScroll, useScrolled, useScrollSpy } from "@/lib/hooks";
import { cn } from "@/utils/cn";
import { ArrowLeft, Close, Instagram, Menu } from "./Icons";
import { btnPrimary, EASE, Logo } from "./ui";

const ids = navLinks.map((link) => link.id);

export default function Header({ onJoin }: { onJoin: () => void }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(20);
  const active = useScrollSpy(ids);
  const close = useCallback(() => setOpen(false), []);
  useLockBodyScroll(open);
  useEscape(open, close);

  const goJoin = () => {
    setOpen(false);
    onJoin();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={cn("transition-[padding] duration-500", scrolled ? "pt-2.5 sm:pt-3" : "pt-4 sm:pt-6")}>
        <div className="container-x">
          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-full transition-all duration-500",
              scrolled
                ? "bg-cream/85 px-3.5 py-2 shadow-[0_22px_55px_-34px_rgba(46,26,28,0.6)] ring-1 ring-ink/[0.06] backdrop-blur-xl sm:px-5 sm:py-2.5"
                : "bg-transparent px-0 py-1.5",
            )}
          >
            <Logo className="shrink-0" />

            <nav aria-label="ناوبری اصلی" className="hidden items-center gap-6 lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className={cn(
                    "relative py-1 text-[13px] font-bold transition-colors duration-300 after:absolute after:-bottom-0.5 after:inset-x-0 after:h-[2px] after:origin-right after:rounded-full after:bg-blush after:transition-transform after:duration-500 hover:text-blush-ink hover:after:scale-x-100",
                    active === link.id ? "text-blush-ink after:scale-x-100" : "text-ink/70 after:scale-x-0",
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="اینستاگرام باشگاه دات"
                className="hidden size-10 place-items-center rounded-full text-ink/65 transition duration-300 hover:bg-petal-soft hover:text-blush-ink sm:grid"
              >
                <Instagram className="size-[18px]" />
              </a>
              <button
                type="button"
                onClick={goJoin}
                className={cn(btnPrimary, "hidden !px-5 !py-3 text-[12.5px] sm:inline-flex")}
              >
                شروع کن
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="باز کردن منو"
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="grid size-11 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-ink/10 transition duration-300 hover:bg-white lg:hidden"
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open && <MobileMenu onClose={close} onJoin={goJoin} active={active} />}
        </AnimatePresence>,
        document.body,
      )}
    </header>
  );
}

function MobileMenu({
  onClose,
  onJoin,
  active,
}: {
  onClose: () => void;
  onJoin: () => void;
  active: string;
}) {
  const reduce = useReducedMotion();

  return (
    <div id="mobile-menu" className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="منوی موبایل">
      <motion.button
        type="button"
        aria-label="بستن منو"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/45 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      <motion.div
        initial={reduce ? false : { y: "-102%" }}
        animate={{ y: 0 }}
        exit={{ y: "-102%" }}
        transition={{ type: "spring", stiffness: 260, damping: 30 }}
        className="relative max-h-[100dvh] overflow-y-auto rounded-b-[38px] bg-cream px-6 pb-8 pt-6 shadow-[0_40px_80px_-30px_rgba(20,15,20,0.6)] sm:px-8"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition duration-300 hover:bg-petal-soft"
          >
            <Close className="size-5" />
          </button>
        </div>

        <nav aria-label="ناوبری موبایل" className="mt-7 flex flex-col">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.id}
              href={`#${link.id}`}
              onClick={onClose}
              initial={reduce ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 + i * 0.05, duration: 0.45, ease: EASE }}
              className={cn(
                "flex items-center justify-between border-b border-ink/[0.07] py-4 text-[21px] font-extrabold transition-colors duration-300",
                active === link.id ? "text-blush-deep" : "text-ink hover:text-blush-ink",
              )}
            >
              {link.label}
              <ArrowLeft className={cn("size-5", active === link.id ? "text-blush" : "text-ink/25")} />
            </motion.a>
          ))}
        </nav>

        <div className="mt-7 flex flex-col gap-2">
          <button type="button" onClick={onJoin} className={cn(btnPrimary, "w-full !py-4 text-sm")}>
            شروع کن
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
          </button>
          <a
            href={brand.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[13px] font-bold text-muted transition duration-300 hover:text-blush-ink"
          >
            <Instagram className="size-[18px]" />
            <span dir="ltr">@{brand.handle}</span>
          </a>
        </div>
      </motion.div>
    </div>
  );
}
