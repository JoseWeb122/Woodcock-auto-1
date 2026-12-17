import { IMG } from "../lib/images";
import { Button, Eyebrow, Section } from "./ui";

const BRANDS = [
  "BMW",
  "MINI",
  "Mazda",
  "Honda",
  "Acura",
  "Volvo",
  "Ford",
  "Lincoln",
  "Subaru",
  "Mitsubishi",
];

export default function Brands() {
  return (
    <Section
      folio="07"
      label="Vehicles & Refinishing"
      tone="surface"
      className="border-t border-line py-24 lg:py-36"
    >
      <header
        className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between"
        data-reveal
      >
        <div>
          <Eyebrow>Vehicle Applications</Eyebrow>
          <h2 className="mt-7 max-w-[18ch] text-[clamp(2.1rem,4.4vw,3.7rem)] text-ink">
            Quality Across the Vehicles We Service.
          </h2>
        </div>
        <p className="eyebrow max-w-[34ch] text-[10px] leading-[2] text-muted">
          Makes listed reflect vehicles serviced by the shop
        </p>
      </header>

      <div className="mt-10 grid grid-cols-2 border-l border-t border-line md:grid-cols-5">
        {BRANDS.map((b, i) => (
          <div
            key={b}
            data-reveal
            className="group relative flex h-24 items-center justify-center border-b border-r border-line bg-paper transition-colors duration-500 hover:bg-forest sm:h-28 md:h-32"
          >
            <span className="eyebrow absolute left-3 top-3 text-[9px] text-muted/70 transition-colors duration-500 group-hover:text-white/40">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-white sm:text-[22px]">
              {b}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-5 max-w-[80ch] text-[12.5px] leading-relaxed text-muted">
        Vehicle brand names are shown solely to indicate the makes serviced by
        Woodcock Auto Body. All trademarks are the property of their respective
        owners; their use here does not imply affiliation, sponsorship, or
        manufacturer authorization.
      </p>

      {/* --------------------------------------------------- sikkens */}
      <div className="mt-24 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6" data-reveal>
          <figure className="relative overflow-hidden">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={IMG.refinish}
                alt="Professional automotive refinishing materials arranged on a workbench"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-[1.04]"
              />
            </div>
            <figcaption className="absolute bottom-0 left-0 bg-paper px-4 py-3">
              <span className="eyebrow text-[9px] text-muted">
                Fig. 02 — Refinishing materials
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6 xl:col-span-5 xl:col-start-8" data-reveal>
          <Eyebrow>Refinishing Technology</Eyebrow>
          <h3 className="mt-7 text-[clamp(1.9rem,3.6vw,3rem)] text-ink">
            Professional Refinishing.
            <br />
            <span className="text-oat">Responsible Results.</span>
          </h3>
          <p className="mt-7 max-w-[52ch] text-[16px] leading-[1.78] text-muted">
            We are proud to use environmentally responsible SIKKENS products
            when refinishing vehicles.
          </p>

          <dl className="mt-9 border-t border-line">
            {[
              ["System", "Automotive refinishing products"],
              ["Application", "Colour matching & topcoat refinishing"],
              ["Approach", "Environmentally responsible materials, whenever possible"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <dt className="eyebrow w-36 shrink-0 text-[9px] text-muted">
                  {k}
                </dt>
                <dd className="text-[15px] leading-snug text-ink">{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="philosophy">Learn About Our Approach</Button>
            <Button href="tel:+18454967598" variant="ghost">
              Speak to the Team
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
