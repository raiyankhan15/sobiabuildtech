import { IMAGES } from "../../lib/sobia";
import { useReveal } from "../../lib/useReveal";

const ITEMS = [
  {
    img: IMAGES.wooden,
    label: "Wooden Beam Ceiling",
    type: "Residential — Villa",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    img: IMAGES.lights,
    label: "Designer Cove Lighting",
    type: "Living Room",
    span: "",
  },
  {
    img: IMAGES.minimalist,
    label: "Minimalist Apartment",
    type: "2BHK · Bangalore",
    span: "",
  },
  {
    img: IMAGES.material,
    label: "Material Showcase",
    type: "Wood & Concrete",
    span: "lg:col-span-2",
  },
  {
    img: IMAGES.hero,
    label: "Luxury Living Hall",
    type: "Premium Residence",
    span: "",
  },
];

export const Gallery = () => {
  const ref = useReveal();
  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      ref={ref}
      className="py-24 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14 md:mb-20">
          <p className="reveal overline mb-5">Selected work</p>
          <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            Spaces we've{" "}
            <em className="italic text-[var(--brand-accent)] font-normal">
              quietly shaped.
            </em>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4 md:gap-6 auto-rows-[280px] lg:auto-rows-[300px]">
          {ITEMS.map((item, i) => (
            <figure
              key={i}
              data-testid={`gallery-item-${i}`}
              className={`reveal reveal-delay-${(i % 4) + 1} group relative overflow-hidden rounded-sm zoom-wrap border border-white/5 ${item.span}`}
            >
              <img
                src={item.img}
                alt={item.label}
                className="zoom-img w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p className="overline text-[var(--brand-primary)]">
                  {item.type}
                </p>
                <p className="font-serif-display text-xl md:text-2xl text-white mt-1.5 leading-tight">
                  {item.label}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
