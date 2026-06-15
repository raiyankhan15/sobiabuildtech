import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../lib/sobia";
import { useReveal } from "../../lib/useReveal";

export const Services = () => {
  const ref = useReveal();
  return (
    <section
      id="services"
      data-testid="services-section"
      ref={ref}
      className="relative py-24 md:py-36 px-6 lg:px-10 bg-[var(--bg-surface-1)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-2xl">
            <p className="reveal overline mb-5">What we do</p>
            <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Every ceiling, <em className="italic text-[var(--brand-accent)] font-normal">every material</em> — under one roof.
            </h2>
          </div>
          <p className="reveal reveal-delay-2 text-white/55 max-w-md text-base leading-relaxed">
            From a single board for a balcony repair to a complete villa
            ceiling — we supply, design and install.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
          {SERVICES.map((s, i) => (
            <article
              key={s.key}
              data-testid={`service-card-${s.key}`}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative bg-[var(--bg-base)] p-7 md:p-9 min-h-[280px] flex flex-col justify-between hover:bg-[var(--bg-surface-2)] transition-colors duration-500`}
            >
              <span className="overline text-white/30 group-hover:text-[var(--brand-primary)] transition-colors">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-serif-display text-2xl md:text-[26px] leading-tight tracking-tight mt-12 group-hover:text-[var(--brand-primary)] transition-colors">
                  {s.title}
                </h3>
                <p className="mt-4 text-sm text-white/55 leading-relaxed">
                  {s.desc}
                </p>
              </div>
              <div className="mt-7 flex items-center justify-between">
                <a
                  href="#contact"
                  className="text-xs uppercase tracking-[0.22em] text-white/40 group-hover:text-[var(--brand-primary)] transition-colors"
                >
                  Enquire
                </a>
                <span className="w-9 h-9 rounded-full border border-white/10 grid place-items-center group-hover:border-[var(--brand-primary)] group-hover:bg-[var(--brand-primary)] group-hover:text-black transition-all duration-300">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
