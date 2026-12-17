import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IMG } from "../lib/images";
import { reducedMotion } from "../lib/smooth";
import { Button, cx } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || reducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        "[data-hero-img]",
        { scale: 1.16, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 1.6, ease: "power2.out" },
        0,
      )
        .fromTo(
          "[data-hero-eyebrow]",
          { y: 16, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8 },
          0.35,
        )
        .fromTo(
          "[data-hero-line] > span",
          { yPercent: 112 },
          { yPercent: 0, duration: 1.15, stagger: 0.1 },
          0.45,
        )
        .fromTo(
          "[data-hero-sub]",
          { y: 22, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.9 },
          0.95,
        )
        .fromTo(
          "[data-hero-cta]",
          { y: 18, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.09 },
          1.1,
        )
        .fromTo(
          "[data-hero-rule]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power4.out" },
          0.75,
        )
        .fromTo(
          "[data-hero-foot]",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8 },
          1.3,
        );

      gsap.fromTo("[data-hero-img]", { yPercent: -4 }, {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to("[data-hero-copy]", {
        yPercent: -8,
        autoAlpha: 0.25,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="relative min-h-[100svh] w-full overflow-hidden bg-surface pt-[74px]"
    >
      {/* cinematic plate */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          data-hero-img
          src={IMG.heroBay}
          alt="A vehicle under linear light bars inside a modern collision repair facility"
          className="absolute inset-x-0 top-[-8%] h-[120%] w-full object-cover object-[62%_center] will-change-transform"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/90 to-transparent sm:via-paper/75 lg:via-paper/58" />
        <div className="absolute inset-0 bg-gradient-to-t from-paper/95 via-transparent to-paper/40" />
      </div>

      {/* folio rail */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-14 border-r border-line/70 lg:block">
        <span className="absolute left-full top-1/2 -translate-y-1/2 pl-4">
          <span className="eyebrow block rotate-180 whitespace-nowrap text-[10px] tracking-[0.3em] text-muted [writing-mode:vertical-rl]">
            § 01 — Washingtonville, NY
          </span>
        </span>
      </div>

      <div
        data-hero-copy
        className="relative mx-auto flex min-h-[calc(100svh-74px)] w-full max-w-[1560px] flex-col justify-center px-5 pb-24 pt-16 sm:px-8 lg:pl-32 lg:pr-14"
      >
        <span
          data-hero-eyebrow
          className="eyebrow mb-7 flex items-center gap-3 text-oat"
        >
          <span className="h-px w-9 bg-oat/70" />
          Collision Repair · Est. Orange County
        </span>

        <h1 className="max-w-full font-display text-[clamp(2.75rem,7.6vw,7.5rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-ink">
          <span
            data-hero-line
            className="block overflow-hidden pb-[0.06em]"
          >
            <span className="block">Precision Restored.</span>
          </span>
          <span
            data-hero-line
            className="block overflow-hidden pb-[0.06em]"
          >
            <span className="block text-oat">Confidence Renewed.</span>
          </span>
        </h1>

        <div
          data-hero-rule
          className="mt-9 h-px w-full max-w-[720px] origin-left bg-ink/15"
        />

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p
            data-hero-sub
            className="max-w-[54ch] text-[16px] leading-[1.7] text-muted sm:text-[17px]"
          >
            For over 50 years, Woodcock Auto Body has delivered exceptional
            collision repair, craftsmanship, and customer care throughout
            Orange County.
          </p>

          <div data-hero-cta className="flex flex-wrap items-center gap-3">
            <Button to="estimate" className="px-8!">
              Request an Estimate
            </Button>
            <Button to="services" variant="ghost" className="px-8!">
              Explore Our Services
            </Button>
          </div>
        </div>

        <div
          data-hero-foot
          className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6"
        >
          <span className="eyebrow flex items-center gap-3 text-[10px] text-ink">
            <span className="inline-block h-2 w-2 bg-oat" />
            50+ Years of Trusted Service
          </span>
          <span className="eyebrow flex items-center gap-3 text-[10px] text-muted">
            <span className="inline-block h-2 w-2 border border-muted/60" />
            Factory-Spec Collision Repairs
          </span>
          <span className="eyebrow flex items-center gap-3 text-[10px] text-muted">
            <span className="inline-block h-2 w-2 border border-muted/60" />
            24/7 Emergency Towing
          </span>
        </div>
      </div>

      {/* scroll indicator */}
      <div
        data-hero-foot
        className={cx(
          "absolute bottom-6 right-5 hidden flex-col items-center gap-3 sm:right-8 lg:right-14 lg:flex",
        )}
      >
        <span className="eyebrow rotate-90 text-[9px] tracking-[0.3em] text-muted">
          Scroll
        </span>
        <span className="relative block h-14 w-px overflow-hidden bg-line">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollDot_2.2s_ease-in-out_infinite] bg-oat" />
        </span>
      </div>

      <style>{`
        @keyframes scrollDot {
          0% { transform: translateY(-100%); }
          60%, 100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
}
