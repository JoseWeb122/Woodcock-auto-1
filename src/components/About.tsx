import { IMG } from "../lib/images";
import { Button, Eyebrow, Section } from "./ui";

const HIGHLIGHTS = [
  "50+ years of experience.",
  "Skilled repair professionals.",
  "Quality-focused workmanship.",
  "Customer-first philosophy.",
  "Environmentally responsible refinishing materials whenever possible.",
];

export default function About() {
  return (
    <Section
      id="about"
      folio="03"
      label="Our Legacy"
      tone="paper"
      className="py-24 lg:py-36"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* plate */}
        <div className="lg:col-span-6 xl:col-span-6" data-reveal>
          <figure className="relative overflow-hidden bg-soft">
            <div className="aspect-[4/5] w-full overflow-hidden lg:aspect-[5/6]">
              <img
                src={IMG.technician}
                alt="A technician inspecting a vehicle's rear quarter panel inside the shop"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 bg-paper px-4 py-3">
              <span className="h-2 w-2 bg-oat" />
              <span className="eyebrow text-[9px] text-muted">
                Fig. 01 — Panel inspection, Washingtonville facility
              </span>
            </figcaption>
          </figure>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
            <span className="eyebrow text-[9px] text-muted">
              Illustrative imagery
            </span>
            <span className="eyebrow text-[9px] text-muted">01 / 01</span>
          </div>
        </div>

        {/* copy */}
        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8">
          <div data-reveal>
            <Eyebrow>Our Legacy</Eyebrow>
            <h2 className="mt-7 max-w-[13ch] text-[clamp(2.1rem,4.4vw,3.9rem)] text-ink">
              More Than Repairs. A Tradition of Trust.
            </h2>
          </div>

          <div
            data-reveal
            className="mt-8 space-y-5 text-[16px] leading-[1.78] text-muted"
          >
            <p>
              Woodcock Auto Body has proudly served Orange County for more than
              50 years. Our commitment has always been simple: put the vehicle
              owner first and restore every vehicle to the factory
              specifications required.
            </p>
            <p>
              Our skilled professionals bring experience, precision, and
              attention to detail to every repair. From the moment your vehicle
              arrives until it is ready to return to the road, our team is
              committed to delivering quality workmanship and attentive
              customer service.
            </p>
          </div>

          <ul
            data-reveal
            className="mt-10 border-t border-line"
          >
            {HIGHLIGHTS.map((h, i) => (
              <li
                key={h}
                className="group flex items-start gap-5 border-b border-line py-4 transition-colors duration-300 hover:bg-surface"
              >
                <span className="eyebrow w-7 shrink-0 pt-1 text-[10px] text-oat">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[15px] leading-snug text-ink">{h}</span>
              </li>
            ))}
          </ul>

          <div data-reveal className="mt-10 flex flex-wrap gap-3">
            <Button to="why" variant="ghost">
              Discover Our Story
            </Button>
            <Button href="tel:+18454967598">Call (845) 496-7598</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
