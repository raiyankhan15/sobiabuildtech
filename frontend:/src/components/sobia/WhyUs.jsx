import { Award, Sparkles, Clock4, ShieldCheck, Wrench, Handshake } from "lucide-react";
import { useReveal } from "../../lib/useReveal";

const REASONS = [
  { icon: Sparkles, title: "Customised Solutions", desc: "Designs tailored to your space, budget and aesthetic." },
  { icon: Award, title: "A-Grade Materials", desc: "Only wholesale-grade, industry-standard supplies." },
  { icon: Wrench, title: "Skilled Craftsmen", desc: "Years of on-site experience across Bangalore." },
  { icon: Clock4, title: "On-Time Delivery", desc: "Disciplined project management keeps you on schedule." },
  { icon: ShieldCheck, title: "Built to Last", desc: "Workmanship that holds up to time and weather." },
  { icon: Handshake, title: "Personal Service", desc: "You speak directly with the owner, not a call centre." },
];

export const WhyUs = () => {
  const ref = useReveal();
  return (
    <section
      id="why"
      data-testid="why-section"
      ref={ref}
      className="relative py-24 md:py-36 px-6 lg:px-10 bg-[var(--bg-surface-1)]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-5">
            <p className="reveal overline mb-5">Why Sobia Buildtech</p>
            <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Six reasons our customers <em className="italic text-[var(--brand-accent)] font-normal">keep coming back.</em>
            </h2>
          </div>
          <p className="reveal reveal-delay-2 lg:col-span-6 lg:col-start-7 text-white/55 text-base md:text-lg leading-relaxed self-end">
            We've spent years earning a reputation in Nagawara. Here's what
            that reputation is actually made of.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                data-testid={`why-item-${i}`}
                className={`reveal reveal-delay-${(i % 4) + 1} group bg-[var(--bg-base)] p-8 md:p-10 hover:bg-[var(--bg-surface-2)] transition-colors duration-500`}
              >
                <div className="w-12 h-12 rounded-full border border-[var(--brand-primary)]/40 grid place-items-center text-[var(--brand-primary)] group-hover:bg-[var(--brand-primary)] group-hover:text-black transition-all duration-300">
                  <Icon size={20} strokeWidth={1.4} />
                </div>
                <h3 className="font-serif-display text-2xl mt-6 leading-tight">
                  {r.title}
                </h3>
                <p className="text-sm text-white/55 mt-3 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
