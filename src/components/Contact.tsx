import {
  ADDRESS_1,
  ADDRESS_2,
  Button,
  EMAIL,
  Eyebrow,
  FAX_DISPLAY,
  MAPS_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  Section,
} from "./ui";

const HOURS = [
  ["Monday – Friday", "8:00 AM – 5:00 PM"],
  ["Towing", "24 / 7"],
];

function LocationMap() {
  return (
    <div className="relative overflow-hidden border border-line bg-surface">
      <svg
        viewBox="0 0 800 520"
        className="block h-auto w-full"
        role="img"
        aria-label="Stylised location diagram showing 71 Woodcock Mountain Road, Washingtonville, New York"
      >
        <rect width="800" height="520" fill="#F3F4F2" />
        {/* parcels */}
        <g stroke="#E4E7E3" strokeWidth="1">
          {Array.from({ length: 16 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="520" />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="800" y2={i * 50} />
          ))}
        </g>
        {/* greenbelt */}
        <path
          d="M0 380 C140 350 260 430 380 400 C520 366 640 440 800 404 L800 520 L0 520 Z"
          fill="#526B58"
          opacity="0.10"
        />
        <path
          d="M0 96 C160 120 300 60 460 92 C600 120 700 78 800 96"
          fill="none"
          stroke="#526B58"
          strokeWidth="10"
          opacity="0.16"
        />
        {/* minor road */}
        <path
          d="M120 520 L150 300 L470 250 L520 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="16"
        />
        <path
          d="M120 520 L150 300 L470 250 L520 0"
          fill="none"
          stroke="#E4E7E3"
          strokeWidth="1"
        />
        {/* main road — Woodcock Mountain Road */}
        <path
          d="M0 210 C150 190 250 260 400 250 C560 240 660 170 800 186"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="30"
        />
        <path
          d="M0 210 C150 190 250 260 400 250 C560 240 660 170 800 186"
          fill="none"
          stroke="#C9CEC8"
          strokeWidth="1.5"
          strokeDasharray="10 8"
        />
        {/* marker */}
        <g transform="translate(408,250)">
          <line x1="0" y1="0" x2="0" y2="-96" stroke="#283D32" strokeWidth="1.5" />
          <circle cx="0" cy="-96" r="7" fill="#283D32" />
          <circle cx="0" cy="-96" r="16" fill="none" stroke="#283D32" strokeWidth="1" opacity="0.5" />
          <circle cx="0" cy="-96" r="26" fill="none" stroke="#283D32" strokeWidth="1" opacity="0.22" />
          <rect x="-8" y="-8" width="16" height="16" fill="#526B58" stroke="#FFFFFF" strokeWidth="2" />
        </g>
        <g transform="translate(432,132)">
          <rect x="0" y="0" width="228" height="58" fill="#FFFFFF" stroke="#E4E7E3" />
          <text
            x="16"
            y="25"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="13"
            letterSpacing="1.6"
            fill="#242725"
          >
            WOODCOCK AUTO BODY
          </text>
          <text
            x="16"
            y="44"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            letterSpacing="1.2"
            fill="#777D78"
          >
            71 WOODCOCK MTN RD
          </text>
        </g>
        {/* road labels */}
        <text
          x="46"
          y="196"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="12"
          letterSpacing="2.4"
          fill="#777D78"
        >
          WOODCOCK MOUNTAIN ROAD
        </text>
        <text
          x="556"
          y="46"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          letterSpacing="2.4"
          fill="#777D78"
        >
          WASHINGTONVILLE, NY
        </text>
        <text
          x="46"
          y="470"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
          letterSpacing="2.4"
          fill="#526B58"
        >
          ORANGE COUNTY
        </text>
        {/* compass */}
        <g transform="translate(736,436)">
          <circle r="26" fill="#FFFFFF" stroke="#E4E7E3" />
          <path d="M0 -16 L6 4 L0 0 L-6 4 Z" fill="#283D32" />
          <text
            y="20"
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            fill="#777D78"
          >
            N
          </text>
        </g>
        {/* scale */}
        <g transform="translate(46,486)">
          <line x1="0" y1="0" x2="72" y2="0" stroke="#242725" strokeWidth="2" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#242725" strokeWidth="2" />
          <line x1="72" y1="-4" x2="72" y2="4" stroke="#242725" strokeWidth="2" />
          <text
            x="82"
            y="4"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="10"
            letterSpacing="1.4"
            fill="#777D78"
          >
            500 FT
          </text>
        </g>
      </svg>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper px-5 py-4">
        <span className="eyebrow text-[9px] text-muted">
          Stylised location diagram
        </span>
        <a
          href={MAPS_URL}
          target="_blank"
          rel="noreferrer"
          className="eyebrow link-underline text-[9px] text-oat"
        >
          Open in Google Maps ↗
        </a>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <Section
      id="contact"
      folio="11"
      label="Contact"
      tone="paper"
      className="py-24 lg:py-36"
    >
      <header
        className="flex flex-col gap-7 border-b border-line pb-9 lg:flex-row lg:items-end lg:justify-between"
        data-reveal
      >
        <div>
          <Eyebrow>Visit Woodcock Auto Body</Eyebrow>
          <h2 className="mt-7 text-[clamp(2.1rem,4.8vw,4.2rem)] text-ink">
            Visit Woodcock Auto Body.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={MAPS_URL}>Get Directions</Button>
          <Button href={PHONE_HREF} variant="ghost">
            Call {PHONE_DISPLAY}
          </Button>
        </div>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* details */}
        <div className="lg:col-span-4" data-reveal>
          <div className="border border-line bg-surface">
            <div className="border-b border-line px-6 py-5">
              <span className="eyebrow text-[9px] text-oat">The Facility</span>
              <p className="mt-3 font-display text-[20px] font-semibold tracking-[-0.02em] text-ink">
                Woodcock Auto Body
              </p>
              <address className="mt-2 not-italic text-[15px] leading-relaxed text-muted">
                {ADDRESS_1}
                <br />
                {ADDRESS_2}
              </address>
            </div>

            <dl className="px-6 py-2">
              {[
                ["Phone", PHONE_DISPLAY, PHONE_HREF],
                ["Fax", FAX_DISPLAY, null],
                ["Email", EMAIL, `mailto:${EMAIL}`],
              ].map(([k, v, href]) => (
                <div
                  key={k as string}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3.5 last:border-b-0"
                >
                  <dt className="eyebrow text-[9px] text-muted">
                    {k as string}
                  </dt>
                  <dd className="font-mono text-[13.5px] text-ink">
                    {href ? (
                      <a
                        href={href as string}
                        className="link-underline transition-colors hover:text-oat"
                      >
                        {v as string}
                      </a>
                    ) : (
                      (v as string)
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 border border-line bg-paper">
            <p className="eyebrow border-b border-line px-6 py-4 text-[9px] text-oat">
              Operating Hours
            </p>
            <dl className="px-6 py-2">
              {HOURS.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-4 border-b border-line py-3 last:border-b-0"
                >
                  <dt className="text-[14px] text-muted">{k}</dt>
                  <dd
                    className={
                      k === "Towing"
                        ? "font-mono text-[13px] font-medium text-oat"
                        : "font-mono text-[13px] text-ink"
                    }
                  >
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <a
            href={PHONE_HREF}
            className="mt-6 flex items-center justify-between gap-4 bg-forest px-6 py-5 text-white transition-colors duration-300 hover:bg-oat"
          >
            <span>
              <span className="eyebrow block text-[9px] text-white/60">
                24/7 Emergency Towing
              </span>
              <span className="mt-1.5 block font-display text-[22px] font-semibold tracking-[-0.02em]">
                {PHONE_DISPLAY}
              </span>
            </span>
            <span aria-hidden="true" className="text-[18px]">
              ↗
            </span>
          </a>
        </div>

        {/* map */}
        <div className="lg:col-span-8" data-reveal>
          <LocationMap />
          <div className="mt-6 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
            {[
              ["Service area", "Orange County, New York"],
              ["Directions", "Off Woodcock Mountain Road"],
              ["Arrival", "Drop off during shop hours"],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper px-5 py-5">
                <p className="eyebrow text-[9px] text-muted">{k}</p>
                <p className="mt-2 text-[14.5px] leading-snug text-ink">{v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
