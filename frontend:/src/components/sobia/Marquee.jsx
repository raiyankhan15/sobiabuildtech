const ITEMS = [
  "Gypsum",
  "PVC",
  "POP",
  "Glass",
  "3D Designer",
  "Wooden",
  "Thermocol",
  "Bisonpanel",
  "Gypsum Boards",
];

export const Marquee = () => {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <section
      data-testid="marquee-section"
      className="relative border-y border-white/10 bg-[var(--bg-surface-1)] py-6 overflow-hidden"
    >
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 px-6 text-white/40 text-sm md:text-base tracking-[0.3em] uppercase whitespace-nowrap font-light"
          >
            {item}
            <span className="text-[var(--brand-primary)]/60">◆</span>
          </span>
        ))}
      </div>
    </section>
  );
};
