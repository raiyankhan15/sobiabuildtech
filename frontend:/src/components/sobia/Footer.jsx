import { BUSINESS, NAV_LINKS, SERVICES } from "../../lib/sobia";
import { Phone, MapPin, Clock } from "lucide-react";

export const Footer = () => {
  return (
    <footer
      data-testid="footer-section"
      className="relative bg-black border-t border-white/10 pt-20 md:pt-24 pb-10 px-6 lg:px-10 overflow-hidden"
    >
      <div className="absolute inset-0 grain pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        {/* Mega type */}
        <p className="font-serif-display text-[20vw] lg:text-[14vw] leading-[0.85] text-white/[0.04] tracking-tighter select-none mb-12 md:mb-16">
          Sobia Buildtech
        </p>

        <div className="grid md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <p className="overline mb-5">Sobia Buildtech</p>
            <p className="font-serif-display text-3xl md:text-4xl leading-tight text-white max-w-md">
              Ceilings that elevate spaces, crafted for trust.
            </p>
            <p className="mt-6 text-white/55 text-sm leading-relaxed max-w-md">
              A trusted false-ceiling contractor & interior raw-material
              supplier serving Bangalore from Nagawara.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="overline mb-5">Explore</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-white/65 hover:text-[var(--brand-primary)] text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-5">
            <p className="overline">Visit · Call · Open</p>
            <div className="flex gap-3 text-white/70 text-sm leading-relaxed">
              <MapPin size={16} className="text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <span>{BUSINESS.address}</span>
            </div>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex gap-3 items-center text-white/85 hover:text-[var(--brand-primary)] transition-colors"
            >
              <Phone size={16} className="text-[var(--brand-primary)]" />
              <span className="font-serif-display text-xl">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
            <div className="flex gap-3 items-center text-white/70 text-sm">
              <Clock size={16} className="text-[var(--brand-primary)]" />
              <span>{BUSINESS.hours}</span>
            </div>
          </div>
        </div>

        <div className="mt-14 md:mt-16 pt-7 border-t border-white/10 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Sobia Buildtech. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            {SERVICES.slice(0, 5).map((s) => s.title.split(" ")[0]).join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
};
