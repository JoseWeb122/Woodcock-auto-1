import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "../lib/images";
import { reducedMotion } from "../lib/smooth";
import { Eyebrow } from "./ui";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    title: "Vehicle Arrival",
    body: "Your vehicle arrives at our facility for an initial assessment.",
    image: IMG.facility,
    tag: "Intake",
  },
  {
    n: "02",
    title: "Damage Assessment",
    body: "Our professionals evaluate visible and hidden damage and coordinate the necessary repairs.",
    image: IMG.technician,
    tag: "Evaluation",
  },
  {
    n: "03",
    title: "Precision Repair",
    body: "Skilled technicians work to restore the vehicle to its required factory specifications.",
    image: IMG.bodywork,
    tag: "Repair",
  },
  {
    n: "04",
    title: "Final Quality Review",
    body: "Attention is given to the completed repair before the vehicle is returned.",
    image: IMG.finish,
    tag: "Sign-off",
  },
];

export default function Process() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-line]",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-track]",
            start: "top 78%",
            end: "bottom 72%",
            scrub: 0.6,
          },
        },
      );

      gsap.from("[data-step]", {
        y: 40,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: { trigger: "[data-track]", start: "top 80%", once: true },
      });

      gsap.from("[data-head]", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="philosophy"
      ref={root}
      className="relative overflow-hidden border-t border-line bg-paper py-24 lg:py-36"
    >
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-14">
        <div className="relative lg:pl-24">
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-full w-px bg-line lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 hidden h-full pl-4 text-muted lg:block"
          >
            <span className="eyebrow rotate-180 text-[10px] tracking-[0.3em] [writing-mode:vertical-rl]">
              § 08 — Repair Philosophy
            </span>
          </span>

          <header
            data-head
            className="flex flex-col gap-7 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between"
          >
            <div>
              <Eyebrow>Our Repair Philosophy</Eyebrow>
              <h2 className="mt-7 text-[clamp(2.1rem,5vw,4.4rem)] text-ink">
                Every Detail Matters.
              </h2>
            </div>
            <p className="max-w-[40ch] text-[15px] leading-[1.75] text-muted">
              A four-stage sequence applied to every vehicle — the same
              order of operations whether the damage is minor or major.
            </p>
          </header>

          {/* track */}
          <div data-track className="relative mt-14">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-[7px] hidden h-px bg-line xl:block"
            >
              <span
                data-line
                className="absolute inset-0 block h-px origin-left scale-x-0 bg-oat"
              />
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-16 xl:grid-cols-4">
              {STEPS.map((s) => (
                <article key={s.n} data-step className="relative">
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 flex h-[15px] w-[15px] shrink-0 items-center justify-center border border-oat bg-paper">
                      <span className="h-[5px] w-[5px] bg-oat" />
                    </span>
                    <span className="eyebrow text-[10px] text-oat">
                      Step {s.n} · {s.tag}
                    </span>
                  </div>

                  <div className="mt-6 aspect-[4/3] w-full overflow-hidden bg-soft">
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover grayscale-[0.15] transition-all duration-[1.2s] ease-out hover:scale-[1.05] hover:grayscale-0"
                    />
                  </div>

                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-mono text-[13px] text-muted">
                      {s.n}
                    </span>
                    <h3 className="text-[20px] leading-[1.2] tracking-[-0.02em] text-ink">
                      {s.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-[34ch] text-[14.5px] leading-[1.7] text-muted">
                    {s.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <p className="eyebrow mt-14 border-t border-line pt-6 text-[9px] leading-[2] text-muted">
            Sequence shown for illustration of shop process · this site does not
            provide live repair tracking
          </p>
        </div>
      </div>
    </section>
  );
}
