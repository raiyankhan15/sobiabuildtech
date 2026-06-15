import { Phone, MessageCircle } from "lucide-react";
import { BUSINESS } from "../../lib/sobia";

export const FloatingCTAs = () => {
  return (
    <div className="fixed bottom-5 right-5 md:bottom-7 md:right-7 z-40 flex flex-col gap-3">
      <a
        data-testid="whatsapp-floating-cta"
        href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
          "Hi Sobia Buildtech, I'd like to enquire about false ceilings."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group w-14 h-14 rounded-full grid place-items-center bg-[#25D366] text-black shadow-[0_10px_30px_-5px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform duration-300"
      >
        <MessageCircle size={22} strokeWidth={1.8} />
      </a>
      <a
        data-testid="call-floating-cta"
        href={`tel:${BUSINESS.phoneTel}`}
        aria-label="Call Sobia Buildtech"
        className="group w-14 h-14 rounded-full grid place-items-center bg-[var(--brand-primary)] text-black shadow-[0_10px_30px_-5px_rgba(193,157,96,0.5)] hover:scale-110 hover:bg-[var(--brand-hover)] transition-all duration-300"
      >
        <Phone size={20} strokeWidth={1.8} />
      </a>
    </div>
  );
};
