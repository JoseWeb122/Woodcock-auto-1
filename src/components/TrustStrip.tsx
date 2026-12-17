import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { reducedMotion } from "../lib/smooth";

gsap.registerPlugin(ScrollTrigger);

type Stat = {
  count?: number;
  suffix?: string;
  unit?: string;
  text?: string;
  detail: string;
};

const STATS: Stat[] = [
  {
    count: 50,
    suffix: "+",
    unit: "Years",
    detail: "Of Automotive Experience",
  },
  { count: 24, suffix: "/7", detail: "Emergency Towing" },
  { text: "Factory-Spec", detail: "Collision Repairs" },
  { text: "Customer First", detail: "Service Philosophy" },
];

export default function TrustStrip() {
  const root = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-stat]", {
        y: 26,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });

      el.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        const suffix = node.dataset.suffix ?? "";
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => {
            node.textContent = `${Math.round(obj.v)}${suffix}`;
          },
        });
      });

      gsap.from("[data-strip-rule]", {
        scaleX: 0,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative border-b border-line bg-paper">
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-14">
        <span
          data-strip-rule
          aria-hidden="true"
          className="block h-px w-full origin-left bg-line"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.detail}
              data-stat
              className={[
                "relative py-8 sm:py-10 lg:py-12",
                i > 0 ? "border-t border-line sm:border-t-0" : "",
                i % 2 === 1 ? "sm:border-l sm:border-line" : "",
                i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : "",
                i > 0 ? "lg:border-l lg:border-line" : "",
              ].join(" ")}
            >
              <p className="flex flex-wrap items-baseline gap-x-2 font-display text-[clamp(1.7rem,2.4vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-ink">
                {s.count !== undefined ? (
                  <>
                    <span
                      data-count={s.count}
                      data-suffix={s.suffix ?? ""}
                      className="tabular-nums"
                    >
                      0{s.suffix ?? ""}
                    </span>
                    {s.unit && <span className="text-oat">{s.unit}</span>}
                  </>
                ) : (
                  <span className="text-oat">{s.text}</span>
                )}
              </p>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-10 bg-ink/20"
              />
              <p className="mt-4 max-w-[26ch] text-[14.5px] leading-snug text-muted">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
