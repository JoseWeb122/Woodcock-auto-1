import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import About from "./components/About";
import Services from "./components/Services";
import WhyWoodcock from "./components/WhyWoodcock";
import Gallery from "./components/Gallery";
import Brands from "./components/Brands";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import EstimateForm from "./components/EstimateForm";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { registerLenis, reducedMotion } from "./lib/smooth";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  useEffect(() => {
    const reduce = reducedMotion();
    let lenis: Lenis | null = null;
    let raf: ((t: number) => void) | null = null;
    let onScroll: (() => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.6,
      });
      registerLenis(lenis);

      onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      raf = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (reduce) return;

      /* section entrances ------------------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 30,
          autoAlpha: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      /* hairlines draw left → right ---------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        });
      });

      /* gentle image parallax ---------------------------------------- */
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = window.setTimeout(refresh, 600);

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      if (lenis) {
        if (onScroll) lenis.off("scroll", onScroll);
        lenis.destroy();
      }
      registerLenis(null);
    };
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <a
        href="#services"
        className="eyebrow sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-oat focus:px-5 focus:py-3 focus:text-[10px] focus:text-white"
      >
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <TrustStrip />
        <About />
        <Services />
        <WhyWoodcock />
        <Gallery />
        <Brands />
        <Process />
        <Testimonials />
        <EstimateForm />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
