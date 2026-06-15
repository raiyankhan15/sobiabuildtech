import { useReveal } from "../../lib/useReveal";
import { IMAGES } from "../../lib/sobia";

export const About = () => {
  const ref = useReveal();
  return (
    <section
      id="about"
      data-testid="about-section"
      ref={ref}
      className="relative py-24 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left column — text */}
        <div className="lg:col-span-7">
          <p className="reveal overline mb-6">About — Our Story</p>
          <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-white">
            A house built on{" "}
            <span className="italic text-[var(--brand-accent)] font-normal">
              precision,
            </span>{" "}
            passed down with care.
          </h2>

          <div className="reveal reveal-delay-2 mt-10 space-y-6 text-white/70 leading-relaxed max-w-2xl">
            <p>
              Sobia Buildtech began on the busy Nagawara Main Road as a trusted
              supplier of gypsum boards, Bisonpanel and false ceiling materials.
              What started as a small storefront has grown — under a new
              generation — into a full-service contracting house for false
              ceilings and interior raw materials.
            </p>
            <p>
              We don't sell online and we don't push catalogues. We listen to
              the room, measure twice, and recommend the right material for the
              moisture, light and life of the space. That's the way our
              customers have trusted us for years — and it's the way we plan to
              earn yours.
            </p>
          </div>

          <div className="reveal reveal-delay-3 mt-12 grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-2xl border-t border-white/10 pt-8">
            <div>
              <p className="font-serif-display text-2xl text-[var(--brand-primary)]">
                Mission
              </p>
              <p className="text-sm text-white/55 mt-2 leading-relaxed">
                Exceed expectations through quality, honesty & on-time delivery.
              </p>
            </div>
            <div>
              <p className="font-serif-display text-2xl text-[var(--brand-primary)]">
                Promise
              </p>
              <p className="text-sm text-white/55 mt-2 leading-relaxed">
                A-grade materials, wholesale pricing, and personal service.
              </p>
            </div>
            <div>
              <p className="font-serif-display text-2xl text-[var(--brand-primary)]">
                Scope
              </p>
              <p className="text-sm text-white/55 mt-2 leading-relaxed">
                Apartments, villas, bungalows, retail and commercial.
              </p>
            </div>
          </div>
        </div>

        {/* Right column — overlapping images */}
        <div className="lg:col-span-5 relative h-[420px] sm:h-[520px] md:h-[600px]">
          <div className="reveal reveal-delay-2 absolute top-0 right-0 w-[78%] h-[68%] overflow-hidden rounded-sm zoom-wrap border border-white/10">
            <img
              src={IMAGES.lights}
              alt="Modern designer ceiling lighting"
              className="zoom-img w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="reveal reveal-delay-3 absolute bottom-0 left-0 w-[68%] h-[58%] overflow-hidden rounded-sm zoom-wrap border border-white/10 shadow-2xl">
            <img
              src={IMAGES.minimalist}
              alt="Clean minimalist space"
              className="zoom-img w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="reveal reveal-delay-4 absolute -bottom-4 right-4 sm:right-10 glass rounded-sm px-5 py-4 max-w-[200px]">
            <p className="font-serif-display text-3xl text-[var(--brand-primary)] leading-none">
              4.4★
            </p>
            <p className="overline mt-2 text-white/50">19 Google reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
};
