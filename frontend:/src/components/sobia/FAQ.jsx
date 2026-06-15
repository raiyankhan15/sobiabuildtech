import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { FAQS } from "../../lib/sobia";
import { useReveal } from "../../lib/useReveal";

export const FAQ = () => {
  const ref = useReveal();
  return (
    <section
      id="faq"
      data-testid="faq-section"
      ref={ref}
      className="py-24 md:py-36 px-6 lg:px-10 bg-[var(--bg-surface-1)]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-14">
          <p className="reveal overline mb-5">FAQ</p>
          <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            Questions, <em className="italic text-[var(--brand-accent)] font-normal">answered.</em>
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              data-testid={`faq-item-${i}`}
              className="reveal border-b border-white/10 last:border-b-0"
            >
              <AccordionTrigger className="text-left font-serif-display text-lg md:text-2xl leading-snug text-white hover:text-[var(--brand-primary)] py-7 hover:no-underline">
                <span className="flex items-baseline gap-5 md:gap-7">
                  <span className="overline text-white/30 shrink-0">
                    0{i + 1}
                  </span>
                  <span>{f.q}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-white/65 text-base leading-relaxed pl-0 md:pl-14 pb-7">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
