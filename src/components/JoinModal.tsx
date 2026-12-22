import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { programs } from "@/lib/data";
import { normalizePhone, useLockBodyScroll } from "@/lib/hooks";
import { cn } from "@/utils/cn";
import { ArrowLeft, Check, ChevronDown, Close, Sparkle } from "./Icons";
import { btnPrimary } from "./ui";

const PLAN_OPTIONS = ["هنوز مطمئن نیستم", ...programs.map((program) => program.title)];
const TIME_OPTIONS = ["صبح", "بعدازظهر", "عصر"];

type Errors = { name?: string; phone?: string };
type Status = "idle" | "sending" | "success";

export default function JoinModal({
  open,
  plan,
  onClose,
}: {
  open: boolean;
  plan?: string;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(PLAN_OPTIONS[0]);
  const [time, setTime] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [submittedPhone, setSubmittedPhone] = useState("");

  const dialogRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  useLockBodyScroll(open);

  /* Reset the form whenever the modal opens (with the chosen program prefilled). */
  useEffect(() => {
    if (!open) {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }
    setName("");
    setPhone("");
    setTime("");
    setNote("");
    setErrors({});
    setStatus("idle");
    setSelectedPlan(plan && PLAN_OPTIONS.includes(plan) ? plan : PLAN_OPTIONS[0]);
  }, [open, plan]);

  /* Focus management, scroll lock and Tab trapping. */
  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 160);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusables = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;

      if (!dialog.contains(current)) {
        event.preventDefault();
        first.focus();
        return;
      }
      if (event.shiftKey && current === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && current === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  useEffect(() => {
    if (status === "success") closeRef.current?.focus({ preventScroll: true });
  }, [status]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;

    const trimmedName = name.trim();
    const normalizedPhone = normalizePhone(phone);
    const nextErrors: Errors = {};

    if (trimmedName.length < 2) nextErrors.name = "نامت را کامل بنویس.";
    if (!/^09\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone = "شماره‌ی موبایلت را درست وارد کن؛ مثل ۰۹۱۲۳۴۵۶۷۸۹.";
    }

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.phone) {
      (nextErrors.name ? nameRef : phoneRef).current?.focus();
      return;
    }

    setStatus("sending");
    setSubmittedPhone(normalizedPhone);
    timerRef.current = window.setTimeout(() => {
      setFirstName(trimmedName.split(" ")[0]);
      setStatus("success");
    }, 850);
  };

  const handleBrowsePrograms = () => {
    onClose();
    window.setTimeout(
      () =>
        document
          .getElementById("programs")
          ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }),
      180,
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
          <motion.div
            className="absolute inset-0 bg-ink/55 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="join-title"
            tabIndex={-1}
            initial={reduce ? false : { opacity: 0, y: 44, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 27, mass: 0.9 }}
            className="relative z-10 max-h-[94dvh] w-full max-w-[560px] overflow-y-auto rounded-t-[34px] bg-cream p-6 shadow-[0_40px_100px_-30px_rgba(20,15,20,0.6)] outline-none sm:rounded-[34px] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -end-16 size-56 rounded-full bg-petal/70 blur-3xl"
            />

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="بستن فرم"
              className="absolute end-5 top-5 z-20 grid size-10 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/[0.08] transition duration-300 hover:bg-petal-soft"
            >
              <Close className="size-[18px]" />
            </button>

            <div className="relative">
              {status === "success" ? (
                <div role="status" aria-live="polite" className="flex flex-col items-center py-4 text-center">
                  <motion.span
                    initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    className="grid size-20 place-items-center rounded-full bg-petal"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-blush text-white">
                      <Check className="size-7" />
                    </span>
                  </motion.span>

                  <h3 className="mt-6 text-[1.55rem] font-black leading-[1.4]">
                    {firstName ? `${firstName} عزیز، ثبت شد!` : "ثبت شد!"}
                  </h3>
                  <p className="mt-3 max-w-sm text-[13.5px] leading-8 text-muted">
                    درخواستت برای <span className="font-bold text-ink">{selectedPlan}</span> ثبت شد. برای
                    هماهنگی جلسه‌ی آشنایی با تو تماس می‌گیریم.
                  </p>

                  <dl className="mt-6 grid w-full gap-2.5 rounded-[22px] bg-white p-4 text-start text-[12.5px] ring-1 ring-ink/[0.05]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">برنامه</dt>
                      <dd className="font-bold">{selectedPlan}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">شماره تماس</dt>
                      <dd dir="ltr" className="font-bold">
                        {submittedPhone}
                      </dd>
                    </div>
                    {time && (
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-muted">زمان دلخواه تماس</dt>
                        <dd className="font-bold">{time}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-6 flex w-full flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={handleBrowsePrograms}
                      className={cn(btnPrimary, "flex-1 !py-4 text-sm")}
                    >
                      دیدن برنامه‌ها
                      <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full border border-ink/10 bg-white px-6 py-4 text-[13px] font-extrabold text-ink transition duration-300 hover:bg-petal-soft"
                    >
                      بستن
                    </button>
                  </div>

                  <p className="mt-4 text-[10.5px] leading-5 text-muted/80">
                    نسخه‌ی نمایشی: اطلاعات این فرم ارسال یا ذخیره نمی‌شود.
                  </p>
                </div>
              ) : (
                <>
                  <span className="inline-flex items-center gap-2 text-[12px] font-extrabold text-blush-ink">
                    <span className="h-px w-5 rounded-full bg-current opacity-60" />
                    عضویت در دات
                  </span>
                  <h2
                    id="join-title"
                    className="mt-3 pe-10 text-[1.7rem] font-black leading-[1.4] tracking-[-0.02em] sm:text-[2rem]"
                  >
                    اولین قدمت را بردار
                  </h2>
                  <p className="mt-2 max-w-md text-[13px] leading-7 text-muted">
                    فرم را پر کن تا برای هماهنگی جلسه‌ی آشنایی با تو تماس بگیریم. انتخاب برنامه هم با خودت
                    است؛ اگر مطمئن نیستی، «هنوز مطمئن نیستم» را انتخاب کن.
                  </p>

                  <form noValidate onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="join-name" className="mb-2 block text-[12.5px] font-bold text-ink/80">
                          نام و نام خانوادگی <span className="text-blush">*</span>
                        </label>
                        <input
                          ref={nameRef}
                          id="join-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(event) => {
                            setName(event.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="مثلاً نگار احمدی"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? "join-name-error" : undefined}
                          className={cn("field", errors.name && "field-error")}
                        />
                        {errors.name && (
                          <p id="join-name-error" className="mt-2 text-[11.5px] font-medium text-blush-ink">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="join-phone" className="mb-2 block text-[12.5px] font-bold text-ink/80">
                          شماره موبایل <span className="text-blush">*</span>
                        </label>
                        <input
                          ref={phoneRef}
                          id="join-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(event) => {
                            setPhone(event.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? "join-phone-error" : undefined}
                          className={cn("field", errors.phone && "field-error")}
                        />
                        {errors.phone && (
                          <p id="join-phone-error" className="mt-2 text-[11.5px] font-medium text-blush-ink">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="join-plan" className="mb-2 block text-[12.5px] font-bold text-ink/80">
                        برنامه‌ی مورد نظرت
                      </label>
                      <div className="relative">
                        <select
                          id="join-plan"
                          name="plan"
                          value={selectedPlan}
                          onChange={(event) => setSelectedPlan(event.target.value)}
                          className="field appearance-none pe-10"
                        >
                          {PLAN_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute end-4 top-1/2 size-4 -translate-y-1/2 text-ink/40"
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="mb-2 block text-[12.5px] font-bold text-ink/80">
                        کدام زمان برای تماس راحت‌تری؟{" "}
                        <span className="font-medium text-muted">(اختیاری)</span>
                      </span>
                      <div role="group" aria-label="زمان دلخواه برای تماس" className="flex flex-wrap gap-2">
                        {TIME_OPTIONS.map((option) => (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={time === option}
                            onClick={() => setTime(time === option ? "" : option)}
                            className={cn(
                              "rounded-full px-4 py-2.5 text-[12.5px] font-bold transition-all duration-300",
                              time === option
                                ? "bg-ink text-cream shadow-[0_16px_34px_-22px_rgba(30,28,36,0.9)]"
                                : "bg-white text-ink/70 ring-1 ring-ink/[0.08] hover:bg-petal-soft hover:text-blush-ink",
                            )}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="join-note" className="mb-2 block text-[12.5px] font-bold text-ink/80">
                        حرفی برای مربی‌ها داری؟{" "}
                        <span className="font-medium text-muted">(اختیاری)</span>
                      </label>
                      <textarea
                        id="join-note"
                        name="note"
                        rows={3}
                        maxLength={300}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                        placeholder="مثلاً: مبتدی هستم و دنبال شروع با پیلاتس هستم."
                        className="field resize-none leading-7"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className={cn(btnPrimary, "w-full !py-4 text-sm disabled:cursor-wait disabled:opacity-70")}
                    >
                      {status === "sending" ? (
                        <>
                          <span
                            aria-hidden="true"
                            className="size-4 animate-spin rounded-full border-2 border-cream/30 border-t-cream"
                          />
                          در حال ثبت...
                        </>
                      ) : (
                        <>
                          ثبت درخواست جلسه‌ی آشنایی
                          <Sparkle className="size-4 transition-transform duration-300 group-hover:rotate-12" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[10.5px] leading-5 text-muted/80">
                      نسخه‌ی نمایشی: اطلاعات این فرم ارسال یا ذخیره نمی‌شود.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
