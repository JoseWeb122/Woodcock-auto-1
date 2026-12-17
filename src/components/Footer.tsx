import { scrollToId } from "../lib/smooth";
import {
  ADDRESS_1,
  ADDRESS_2,
  EMAIL,
  FAX_DISPLAY,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  Wordmark,
} from "./ui";

const NAV = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About Us" },
  { id: "why", label: "Why Woodcock" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  "Collision & Auto Body Repair",
  "Professional Auto Detailing",
  "24/7 Towing Services",
  "Repair Estimates",
  "Refinishing",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-white">
      <div className="graph-paper-dark absolute inset-0 opacity-70" />

      <div className="relative mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-14">
        {/* statement */}
        <div className="border-b border-white/12 py-16 lg:py-20">
          <p
            data-reveal
            className="max-w-[22ch] font-display text-[clamp(2rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.04em]"
          >
            Over 50 years of experience.
            <br />
            <span className="text-white/50">Precision in every repair.</span>
            <br />
            <span className="text-white/50">Confidence in every return.</span>
          </p>
          <div
            data-reveal
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a
              href={PHONE_HREF}
              className="eyebrow group inline-flex items-center gap-3 rounded-[2px] bg-white px-7 py-4 text-[11px] text-forest transition-colors duration-300 hover:bg-oat hover:text-white"
            >
              Call {PHONE_DISPLAY}
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
            <button
              type="button"
              onClick={() => scrollToId("estimate")}
              className="eyebrow inline-flex items-center gap-3 rounded-[2px] border border-white/30 px-7 py-4 text-[11px] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-forest"
            >
              Request an Estimate
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>

        {/* columns */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Wordmark invert />
            <p className="mt-6 max-w-[42ch] text-[14.5px] leading-[1.75] text-white/55">
              Woodcock Auto Body is Orange County's collision repair center in
              Washingtonville, New York. Customer service and quality have been
              the backbone of more than 50 years of work.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <span className="h-2 w-2 bg-oat" />
              <span className="eyebrow text-[9px] text-white/60">
                50+ Years · Family served Orange County
              </span>
            </div>
          </div>

          <nav className="lg:col-span-2" aria-label="Footer navigation">
            <p className="eyebrow text-[9px] text-white/40">Navigate</p>
            <ul className="mt-5 space-y-3">
              {NAV.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(n.id)}
                    className="link-underline text-[14.5px] text-white/70 transition-colors hover:text-white"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[9px] text-white/40">Services</p>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <button
                    type="button"
                    onClick={() => scrollToId("services")}
                    className="link-underline text-left text-[14.5px] text-white/70 transition-colors hover:text-white"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-[9px] text-white/40">Contact</p>
            <address className="mt-5 not-italic text-[14.5px] leading-[1.9] text-white/70">
              Woodcock Auto Body
              <br />
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="link-underline hover:text-white">
                {ADDRESS_1}
              </a>
              <br />
              {ADDRESS_2}
            </address>
            <ul className="mt-4 space-y-2 font-mono text-[13.5px] text-white/70">
              <li>
                <a href={PHONE_HREF} className="link-underline hover:text-white">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-white/50">Fax {FAX_DISPLAY}</li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="link-underline break-all hover:text-white"
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* hours + towing */}
        <div className="grid grid-cols-1 gap-px border-t border-white/12 bg-white/10 sm:grid-cols-3">
          <div className="bg-forest px-0 py-6 sm:px-6">
            <p className="eyebrow text-[9px] text-white/40">Shop Hours</p>
            <p className="mt-2 font-mono text-[14px] text-white/85">
              Mon – Fri · 8:00 AM – 5:00 PM
            </p>
          </div>
          <div className="bg-forest px-0 py-6 sm:px-6">
            <p className="eyebrow text-[9px] text-white/40">Towing</p>
            <p className="mt-2 font-mono text-[14px] text-white/85">
              24 hours · 7 days a week
            </p>
          </div>
          <div className="bg-forest px-0 py-6 sm:px-6">
            <p className="eyebrow text-[9px] text-white/40">Social</p>
            <p className="mt-2 text-[13.5px] text-white/50">
              No verified social profiles listed.
            </p>
          </div>
        </div>

        {/* bottom */}
        <div className="flex flex-col gap-4 border-t border-white/12 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow text-[9px] leading-[2] text-white/45">
            © 2026 Woodcock Auto Body. All Rights Reserved.
          </p>
          <p className="eyebrow text-[9px] leading-[2] text-white/35">
            Washingtonville, New York · Est. Orange County · Frontend prototype
          </p>
        </div>
      </div>

      {/* back to top */}
      <button
        type="button"
        onClick={() => scrollToId("home")}
        aria-label="Back to top"
        className="absolute right-5 top-10 hidden h-12 w-12 items-center justify-center border border-white/25 text-white/70 transition-colors duration-300 hover:border-white hover:bg-white hover:text-forest sm:right-8 lg:right-14 lg:flex"
      >
        ↑
      </button>
    </footer>
  );
}
