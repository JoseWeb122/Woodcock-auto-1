import { useEffect, useRef, useState } from "react";
import { Eyebrow, Section, cx } from "./ui";

type Slot = {
  n: string;
  topic: string;
  line: string;
};

const SLOTS: Slot[] = [
  {
    n: "01",
    topic: "Customer Experience",
    line: "Reserved for a verified account of how a customer was treated from drop-off to pickup.",
  },
  {
    n: "02",
    topic: "Repair Quality",
    line: "Reserved for verified feedback on the standard of the completed repair.",
  },
  {
    n: "03",
    topic: "Professional Communication",
    line: "Reserved for verified feedback on estimates, updates, and clarity throughout the repair.",
  },
  {
    n: "04",
    topic: "Overall Satisfaction",
    line: "Reserved for a verified customer statement on returning to the road.",
  },
];

const FACTS: Array<[string, string]> = [
  ["In business", "50+ years"],
  ["Serving", "Orange County, NY"],
  ["Shop hours", "Mon – Fri, 8:00 AM – 5:00 PM"],
  ["Towing", "24 / 7 availability"],
  ["Facility", "71 Woodcock Mountain Road"],
  ["Direct line", "(845) 496-7598"],
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const track = useRef<HTMLDivElement | null>(null);
  const wrap = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = window.setInterval(
      () => setI((v) => (v + 1) % SLOTS.length),
      7000,
    );
    return () => window.clearInterval(t);
  }, [paused]);

  const go = (n: number) => setI((n + SLOTS.length) % SLOTS.length);

  return (
    <Section
      folio="09"
      label="Customer Trust"
      tone="soft"
      className="border-t border-line py-24 lg:py-36"
      innerClassName="graph-paper"
    >
      <header
        className="flex flex-col gap-7 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between"
        data-reveal
      >
        <div>
          <Eyebrow>Customer Trust</Eyebrow>
          <h2 className="mt-7 max-w-[15ch] text-[clamp(2.1rem,4.6vw,4.1rem)] text-ink">
            Trusted by Generations.
            <br />
            <span className="text-oat">Driven by Quality.</span>
          </h2>
        </div>
        <p className="max-w-[40ch] text-[15px] leading-[1.75] text-muted">
          Testimonials are published only once they can be verified with their
          source. The slots below are reserved for confirmed customer feedback.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* reputation / verified facts */}
        <aside className="lg:col-span-4" data-reveal>
          <span className="eyebrow block text-[10px] text-ink">
            Verified Business Information
          </span>
          <dl className="mt-5 border-t border-line bg-paper/70">
            {FACTS.map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-line px-4 py-3.5"
              >
                <dt className="eyebrow text-[9px] text-muted">{k}</dt>
                <dd className="text-right font-mono text-[13px] tracking-tight text-ink">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[13px] leading-relaxed text-muted">
            Figures above are taken from published business information. No
            ratings, awards, or review counts are shown that have not been
            confirmed.
          </p>
        </aside>

        {/* carousel */}
        <div
          className="lg:col-span-8"
          ref={wrap}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          data-reveal
        >
          <div className="overflow-hidden border border-line bg-paper">
            <div
              ref={track}
              className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translate3d(-${i * 100}%,0,0)` }}
            >
              {SLOTS.map((s) => (
                <figure
                  key={s.n}
                  className="w-full shrink-0 px-6 py-9 sm:px-10 sm:py-12"
                  aria-hidden={SLOTS[i].n !== s.n}
                >
                  <div className="flex items-start justify-between gap-6">
                    <span
                      aria-hidden="true"
                      className="font-display text-[64px] leading-[0.6] text-oat/35"
                    >
                      &ldquo;
                    </span>
                    <span className="eyebrow shrink-0 text-[9px] text-muted">
                      Slot {s.n}
                    </span>
                  </div>

                  <blockquote className="mt-6 max-w-[46ch] font-display text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.4] tracking-[-0.02em] text-ink">
                    {s.line}
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
                    <div>
                      <p className="eyebrow text-[10px] text-oat">{s.topic}</p>
                      <p className="mt-2 text-[13.5px] text-muted">
                        Verified customer name and review to be published here.
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex gap-1.5" aria-hidden="true">
                        {[0, 1, 2, 3, 4].map((k) => (
                          <span
                            key={k}
                            className="h-3 w-3 border border-dashed border-muted/60"
                          />
                        ))}
                      </span>
                      <span className="eyebrow text-[9px] text-muted">
                        Pending source
                      </span>
                    </div>
                  </div>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              {SLOTS.map((s, k) => (
                <button
                  key={s.n}
                  type="button"
                  aria-label={`Go to testimonial slot ${s.n}`}
                  aria-current={k === i}
                  onClick={() => go(k)}
                  className={cx(
                    "h-[3px] transition-all duration-500",
                    k === i ? "w-10 bg-oat" : "w-5 bg-line hover:bg-muted/60",
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <span className="eyebrow mr-2 text-[9px] text-muted">
                {String(i + 1).padStart(2, "0")} /{" "}
                {String(SLOTS.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => go(i - 1)}
                className="flex h-11 w-11 items-center justify-center border border-line bg-paper text-ink transition-colors duration-300 hover:border-oat hover:bg-oat hover:text-white"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => go(i + 1)}
                className="flex h-11 w-11 items-center justify-center border border-line bg-paper text-ink transition-colors duration-300 hover:border-oat hover:bg-oat hover:text-white"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
