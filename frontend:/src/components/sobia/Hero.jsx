import { ArrowDownRight, Star, Clock } from "lucide-react";
import { BUSINESS, IMAGES } from "../../lib/sobia";

export const Hero = () => {
  return (
    <section
      id="home"
      data-testid="hero-section"
      className="relative min-h-[100svh] w-full overflow-hidden flex items-end"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Luxury interior with designer ceiling"
          className="w-full h-full object-cover scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-black/55 to-black/35" />
        <div className="absolute inset-0 grain" />
      </div>

      {/* Top-right floating meta — desktop only */}
      <div className="hidden md:flex absolute top-28 right-10 flex-col items-end gap-2 z-10">
        <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-xs text-white/85">
          <Star size={13} className="fill-[var(--brand-primary)] text-[var(--brand-primary)]" />
          <span className="font-medium">{BUSINESS.rating}</span>
          <span className="text-white/40">·</span>
          <span>{BUSINESS.reviewCount} Google reviews</span>
        </div>
        <div className="glass rounded-full px-4 py-2 flex items-center gap-2 text-xs text-white/85">
          <Clock size={13} className="text-[var(--brand-primary)]" />
          <span>{BUSINESS.hours}</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pb-16 md:pb-24 pt-32">
        <div className="reveal in-view">
          <p className="overline mb-6">
            Est. Bangalore · False Ceiling & Interior Materials
          </p>
        </div>

        <h1
          data-testid="hero-headline"
          className="reveal in-view reveal-delay-1 font-serif-display text-[44px] leading-[1.02] sm:text-6xl md:text-7xl lg:text-[112px] lg:leading-[0.95] tracking-tight text-white max-w-5xl"
        >
          Ceilings that <em className="italic text-[var(--brand-accent)] font-normal">elevate</em>
          <br />
          spaces, <span className="text-white/70">crafted for</span> trust.
        </h1>

        <p className="reveal in-view reveal-delay-2 mt-8 max-w-xl text-white/70 text-base md:text-lg leading-relaxed">
          A second-generation interior materials house in Nagawara, Bangalore —
          supplying and installing premium false ceilings, gypsum boards and
          Bisonpanel for homes, villas and commercial spaces.
        </p>

        <div className="reveal in-view reveal-delay-3 mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#contact"
            data-testid="hero-quote-cta"
            className="btn-brand inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium tracking-wide"
          >
            Get a Free Quote
            <ArrowDownRight size={17} />
          </a>
          <a
            href="#services"
            data-testid="hero-services-cta"
            className="btn-ghost inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium tracking-wide"
          >
            Explore Services
          </a>
        </div>

        {/* Bottom band stats */}
        <div className="reveal in-view reveal-delay-4 mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6 border-t border-white/10 pt-8">
          {[
            { k: "24/7", v: "Always available" },
            { k: "15+", v: "Years of trust" },
            { k: "7", v: "Ceiling materials" },
            { k: "500+", v: "Projects delivered" },
          ].map((s) => (
            <div key={s.k}>
              <p className="font-serif-display text-3xl md:text-4xl text-white">
                {s.k}
              </p>
              <p className="overline mt-2 text-white/40">{s.v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
