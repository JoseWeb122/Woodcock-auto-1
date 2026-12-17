import { IMG } from "../lib/images";
import { Button, Eyebrow, Section, cx } from "./ui";

type Service = {
  folio: string;
  title: string;
  description: string;
  points: string[];
  image: string;
  alt: string;
  cta: string;
  href: string;
  variant?: "ghost";
};

const SERVICES: Service[] = [
  {
    folio: "01",
    title: "Collision & Auto Body Repair",
    description:
      "From minor damage to comprehensive collision repairs, our experienced technicians carefully assess vehicle damage and work to restore your vehicle to its pre-accident condition.",
    points: [
      "Collision damage assessment",
      "Factory-specification repairs",
      "Professional bodywork",
      "Vehicle damage inspections",
      "Repair estimates",
    ],
    image: IMG.bodywork,
    alt: "Bare metal quarter panel being worked on during a collision repair",
    cta: "Explore Collision Repair",
    href: "#estimate",
  },
  {
    folio: "02",
    title: "Professional Auto Detailing",
    description:
      "Protect your vehicle's appearance and value with professional interior and exterior detailing performed with exceptional attention to detail.",
    points: [
      "Interior detailing",
      "Exterior detailing",
      "Professional cleaning",
      "Vehicle appearance restoration",
      "Careful finishing",
    ],
    image: IMG.detailing,
    alt: "Microfibre cloth polishing the fender of a dark vehicle",
    cta: "Explore Detailing",
    href: "#estimate",
  },
  {
    folio: "03",
    title: "24/7 Towing Services",
    description:
      "When unexpected vehicle trouble happens, Woodcock Auto Body provides access to 24-hour towing services to help get your vehicle where it needs to go.",
    points: [
      "24-hour towing availability",
      "Vehicle transportation",
      "Collision-related towing assistance",
    ],
    image: IMG.tow,
    alt: "A flatbed tow truck at dusk on a suburban roadside",
    cta: "Call for Towing",
    href: "tel:+18454967598",
  },
];

export default function Services() {
  return (
    <Section
      id="services"
      folio="04"
      label="What We Do"
      tone="soft"
      className="py-24 lg:py-36"
      innerClassName="graph-paper"
    >
      <header className="max-w-[62ch]" data-reveal>
        <Eyebrow>What We Do</Eyebrow>
        <h2 className="mt-7 text-[clamp(2.1rem,4.6vw,4.1rem)] text-ink">
          Complete Automotive Care.
          <br />
          <span className="text-oat">Exceptional Craftsmanship.</span>
        </h2>
        <p className="mt-6 max-w-[56ch] text-[16px] leading-[1.75] text-muted">
          Three disciplines, one standard. Every vehicle that passes through
          our Washingtonville facility is treated to the same measured,
          documented approach.
        </p>
      </header>

      <div className="mt-14 grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        {SERVICES.map((s, i) => (
          <article
            key={s.folio}
            data-reveal
            className={cx(
              "group flex flex-col bg-paper transition-colors duration-500 hover:bg-surface",
              i === 2 && "md:col-span-2 xl:col-span-1",
            )}
          >
            <div className="relative overflow-hidden">
              <div className="aspect-[16/11] w-full overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <span className="eyebrow absolute left-0 top-0 bg-paper px-4 py-2.5 text-[10px] text-oat">
                Service {s.folio}
              </span>
              <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/[0.06]" />
            </div>

            <div className="flex flex-1 flex-col p-7 lg:p-8">
              <h3 className="text-[22px] leading-[1.15] tracking-[-0.03em] text-ink lg:text-[25px]">
                {s.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.72] text-muted">
                {s.description}
              </p>

              <ul className="mt-6 border-t border-line">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-center gap-3 border-b border-line py-2.5 text-[13.5px] text-ink/85"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-oat"
                    />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-1">
                <a
                  href={s.href}
                  className="eyebrow group/cta inline-flex items-center gap-3 text-[10px] text-ink transition-colors hover:text-oat"
                >
                  {s.cta}
                  <svg
                    viewBox="0 0 16 10"
                    className="h-[9px] w-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 5h14M10 1l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.4"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        data-reveal
        className="mt-12 flex flex-col items-start justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center"
      >
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">
          Not sure which service you need? Describe the damage and our team
          will help you determine the right next step.
        </p>
        <Button to="estimate">Request an Estimate</Button>
      </div>
    </Section>
  );
}
