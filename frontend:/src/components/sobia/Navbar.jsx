import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "../../lib/sobia";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        data-testid="nav-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-black/60 border-b border-white/10"
            : "backdrop-blur-md bg-black/20 border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          <a
            data-testid="nav-logo"
            href="#home"
            className="flex items-center gap-3 group"
            onClick={close}
          >
            <span className="w-9 h-9 rounded-full grid place-items-center border border-[var(--brand-primary)]/60 text-[var(--brand-primary)] font-serif-display text-lg group-hover:bg-[var(--brand-primary)] group-hover:text-black transition-all duration-500">
              S
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif-display text-base md:text-lg tracking-tight">
                Sobia <span className="text-[var(--brand-primary)]">Buildtech</span>
              </span>
              <span className="overline mt-1 text-[10px] md:text-[11px] text-white/40">
                Nagawara · Bangalore
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-9">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className="text-sm text-white/70 hover:text-[var(--brand-primary)] transition-colors tracking-wide"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              data-testid="nav-call-button"
              href={`tel:${BUSINESS.phoneTel}`}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full btn-brand text-sm font-medium"
            >
              <Phone size={15} strokeWidth={2} />
              Call now
            </a>

            <button
              data-testid="nav-mobile-toggle"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden w-10 h-10 grid place-items-center rounded-full border border-white/10 text-white/90 hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      {open && (
        <div
          data-testid="nav-mobile-menu"
          className="fixed inset-0 z-40 bg-[var(--bg-base)]/98 backdrop-blur-2xl lg:hidden menu-overlay pt-20"
        >
          <div className="absolute inset-0 grain pointer-events-none" />
          <div className="relative flex flex-col h-full px-8 pb-12 overflow-y-auto">
            <nav className="flex-1 flex flex-col justify-center gap-2 -mt-10">
              {NAV_LINKS.map((l, i) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={close}
                  data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                  className="menu-link group flex items-baseline justify-between border-b border-white/5 py-5"
                  style={{ animationDelay: `${0.06 * i + 0.1}s` }}
                >
                  <span className="font-serif-display text-3xl sm:text-4xl text-white group-hover:text-[var(--brand-primary)] transition-colors">
                    {l.label}
                  </span>
                  <span className="overline text-white/30 group-hover:text-[var(--brand-primary)] transition-colors">
                    0{NAV_LINKS.indexOf(l) + 1}
                  </span>
                </a>
              ))}
            </nav>
            <div className="pt-8 border-t border-white/10">
              <p className="overline text-white/40 mb-3">Get in touch</p>
              <a
                href={`tel:${BUSINESS.phoneTel}`}
                className="block font-serif-display text-2xl text-[var(--brand-primary)]"
                onClick={close}
              >
                {BUSINESS.phoneDisplay}
              </a>
              <p className="text-white/50 mt-3 text-sm leading-relaxed">
                {BUSINESS.address}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
