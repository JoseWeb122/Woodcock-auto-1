import { Eyebrow, Section } from "./ui";

const FEATURES = [
  {
    n: "01",
    title: "Certified Collision Repairs",
    body: "Professional repair services with attention to vehicle specifications and repair quality.",
    icon: (
      <>
        <path d="M16 3 5 7.5v8.2C5 22.3 9.9 27.6 16 29c6.1-1.4 11-6.7 11-13.3V7.5L16 3Z" />
        <path d="m11 16 3.6 3.6L21.5 12" />
      </>
    ),
  },
  {
    n: "02",
    title: "Quality Assurance",
    body: "A careful approach to evaluating repairs and maintaining high workmanship standards.",
    icon: (
      <>
        <rect x="6" y="4" width="20" height="24" rx="1" />
        <path d="M11 4.5h10V9H11z" />
        <path d="m11 17 3.4 3.4L21.5 13" />
      </>
    ),
  },
  {
    n: "03",
    title: "Customer-First Service",
    body: "A team committed to making the repair experience more comfortable, transparent, and convenient.",
    icon: (
      <>
        <circle cx="16" cy="11" r="5" />
        <path d="M5.5 28c1.6-5.3 5.6-8.5 10.5-8.5S25 22.7 26.5 28" />
      </>
    ),
  },
  {
    n: "04",
    title: "Precision & Attention to Detail",
    body: "Every repair receives careful attention, from the initial assessment through the finishing process.",
    icon: (
      <>
        <circle cx="16" cy="16" r="11" />
        <circle cx="16" cy="16" r="4" />
        <path d="M16 1.5v7M16 23.5v7M1.5 16h7M23.5 16h7" />
      </>
    ),
  },
];

export default function WhyWoodcock() {
  return (
    <Section
      id="why"
      folio="05"
      label="Why Woodcock"
      tone="forest"
      className="overflow-hidden py-24 lg:py-36"
      innerClassName="graph-paper-dark"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
        <header className="lg:col-span-5" data-reveal>
          <Eyebrow invert>Why Woodcock</Eyebrow>
          <h2 className="mt-7 text-[clamp(2.1rem,4.4vw,3.9rem)] text-white">
            Quality Is Not an Option.
            <br />
            <span className="text-white/55">It's Our Standard.</span>
          </h2>
          <div className="mt-8 h-px w-full max-w-[320px] bg-white/20" />
          <p className="mt-7 max-w-[42ch] text-[16px] leading-[1.75] text-white/60">
            Five decades of repairs have shaped a simple working method:
            assess thoroughly, repair to specification, and check the result
            before the keys go back to the owner.
          </p>
          <p className="eyebrow mt-10 flex items-center gap-3 text-[10px] text-white/45">
            <span className="h-px w-9 bg-white/30" />
            Washingtonville, New York · Est. Orange County
          </p>
        </header>

        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div
                key={f.n}
                data-reveal
                className="group relative border-t border-white/15 py-9 sm:py-10"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-white/50 transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[2px] bg-white/[0.07] transition-colors duration-500 group-hover:bg-oat">
                    <svg
                      viewBox="0 0 32 32"
                      className="h-7 w-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      {f.icon}
                    </svg>
                  </span>
                  <span className="eyebrow pt-1 text-[11px] text-white/35">
                    {f.n}
                  </span>
                </div>
                <h3 className="mt-6 max-w-[16ch] text-[19px] leading-[1.25] tracking-[-0.02em] text-white">
                  {f.title}
                </h3>
                <p className="mt-3.5 max-w-[38ch] text-[14.5px] leading-[1.7] text-white/55">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
