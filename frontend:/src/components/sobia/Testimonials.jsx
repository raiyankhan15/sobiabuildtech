import { Star, Quote } from "lucide-react";
import { TESTIMONIALS, BUSINESS } from "../../lib/sobia";
import { useReveal } from "../../lib/useReveal";

export const Testimonials = () => {
  const ref = useReveal();
  return (
    <section
      id="reviews"
      data-testid="reviews-section"
      ref={ref}
      className="py-24 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-2xl">
            <p className="reveal overline mb-5">Reviews · Google</p>
            <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Loved by{" "}
              <em className="italic text-[var(--brand-accent)] font-normal">
                Nagawara,
              </em>{" "}
              rated by Google.
            </h2>
          </div>
          <div className="reveal reveal-delay-2 glass rounded-sm px-6 py-5 flex items-center gap-5">
            <p className="font-serif-display text-5xl text-[var(--brand-primary)] leading-none">
              {BUSINESS.rating}
            </p>
            <div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={14}
                    className={
                      n <= Math.round(BUSINESS.rating)
                        ? "fill-[var(--brand-primary)] text-[var(--brand-primary)]"
                        : "text-white/20"
                    }
                  />
                ))}
              </div>
              <p className="overline text-white/40 mt-2">
                {BUSINESS.reviewCount} verified reviews
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              data-testid={`review-card-${i}`}
              className={`reveal reveal-delay-${i + 1} glass rounded-sm p-7 md:p-8 flex flex-col gap-5 hover:border-[var(--brand-primary)]/40 transition-colors duration-500`}
            >
              <Quote
                size={28}
                strokeWidth={1}
                className="text-[var(--brand-primary)]/70"
              />
              <p className="text-white/80 leading-relaxed text-[15px] flex-1">
                "{t.text}"
              </p>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={13}
                    className={
                      n <= t.rating
                        ? "fill-[var(--brand-primary)] text-[var(--brand-primary)]"
                        : "text-white/20"
                    }
                  />
                ))}
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="font-serif-display text-lg text-white">
                  {t.name}
                </p>
                <p className="overline text-white/35 mt-1">
                  {t.role} · {t.when}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};