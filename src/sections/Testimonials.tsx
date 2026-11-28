import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import { Star, X } from "lucide-react";
import { UpworkIcon } from "../components/icons/UpworkIcon";
import { testimonials, testimonialsCopy } from "../data/testimonials";
import type { Testimonial } from "../types";

const UPWORK_PROFILE = "https://www.upwork.com/freelancers/~01205234478041cf4f";
const LONG_REVIEW = 320;

const platformIcon: Record<Testimonial["platform"], { icon: React.FC<{ size: number }>; label: string }> = {
  upwork: { icon: UpworkIcon, label: "Upwork" },
  linkedin: { icon: ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ), label: "LinkedIn" },
  direct: { icon: ({ size }) => <Star size={size} />, label: "Client" },
};

const Stars = ({ rating }: { rating: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: rating }).map((_, i) => (
      <Star key={i} size={16} className="fill-amber-400 text-amber-400" strokeWidth={1.5} />
    ))}
    <span className="ml-1.5 text-sm font-medium text-amber-500">{rating.toFixed(1)}</span>
  </div>
);

const Author = ({ t }: { t: Testimonial }) => {
  const PlatformIcon = platformIcon[t.platform].icon;
  return (
    <div className="flex items-center justify-between gap-4 border-t border-border pt-4">
      <div>
        <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
        <p className="text-xs text-muted-foreground">{t.role}</p>
      </div>
      <a
        href={UPWORK_PROFILE}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-1.5 rounded-md border border-border/60 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:bg-border/30"
        title={platformIcon[t.platform].label}
      >
        <PlatformIcon size={14} />
        {platformIcon[t.platform].label}
      </a>
    </div>
  );
};

const ReviewDialog = ({ review, onClose }: { review: Testimonial | null; onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!review) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [review, onClose]);

  return createPortal(
    <AnimatePresence>
      {review && (
        <m.div
          key="review-dialog"
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div aria-hidden className="absolute inset-0 bg-background/60 backdrop-blur-md" onClick={onClose} />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="review-dialog-title"
            className="glass-card relative flex max-h-[min(85svh,720px)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-card shadow-2xl"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          >
            <div className="flex items-start justify-between gap-4 px-6 pb-4 pt-6 sm:px-8 sm:pt-8">
              <div>
                <Stars rating={review.rating} />
                <h3 id="review-dialog-title" className="mt-3 text-lg font-semibold text-card-foreground">
                  {testimonialsCopy.dialogTitle(review.name)}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={testimonialsCopy.close}
                className="press flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/60 text-muted-foreground transition-colors hover:bg-border/30 hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>
            <div className="overflow-y-auto overscroll-contain px-6 sm:px-8">
              <blockquote className="whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
                &ldquo;{review.content}&rdquo;
              </blockquote>
            </div>
            <div className="px-6 pb-6 pt-5 sm:px-8 sm:pb-8">
              <Author t={review} />
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export const Testimonials = () => {
  const [open, setOpen] = useState<Testimonial | null>(null);
  const close = useRef(() => setOpen(null)).current;

  return (
    <section className="relative py-24">
      <div className="container-page mx-auto">
        <m.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            What Clients Say
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Feedback from clients and collaborators I&apos;ve worked with.
          </p>
        </m.div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => {
            const long = t.content.length > LONG_REVIEW;
            return (
              <m.div
                key={t.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.05, duration: 0.35 }}
                className="flex flex-col glass-card rounded-3xl p-6"
              >
                <div className="mb-4">
                  <Stars rating={t.rating} />
                </div>
                <div className="mb-6 flex-1">
                  <blockquote
                    className={`whitespace-pre-line text-sm leading-relaxed text-muted-foreground ${long ? "line-clamp-6" : ""}`}
                  >
                    &ldquo;{t.content}&rdquo;
                  </blockquote>
                  {long && (
                    <button
                      type="button"
                      onClick={() => setOpen(t)}
                      aria-haspopup="dialog"
                      className="mt-2 text-xs font-semibold text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
                    >
                      {testimonialsCopy.readMore}
                    </button>
                  )}
                </div>
                <Author t={t} />
              </m.div>
            );
          })}
        </div>
      </div>
      <ReviewDialog review={open} onClose={close} />
    </section>
  );
};
