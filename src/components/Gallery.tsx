import { useCallback, useEffect, useRef, useState } from "react";
import { IMG } from "../lib/images";
import { lockScroll } from "../lib/smooth";
import { Eyebrow, cx } from "./ui";

type Cat = "All Work" | "Collision Repair" | "Auto Body" | "Detailing";

type Item = {
  id: number;
  src: string;
  title: string;
  note: string;
  cat: Exclude<Cat, "All Work">;
  ratio: string;
};

const ITEMS: Item[] = [
  {
    id: 1,
    src: IMG.bodywork,
    title: "Quarter panel stripped to bare metal",
    note: "Structural repair stage",
    cat: "Collision Repair",
    ratio: "aspect-[4/5]",
  },
  {
    id: 2,
    src: IMG.finish,
    title: "Fresh clear coat under light bars",
    note: "Refinishing stage",
    cat: "Auto Body",
    ratio: "aspect-[16/10]",
  },
  {
    id: 3,
    src: IMG.technician,
    title: "Panel inspection by hand",
    note: "Assessment stage",
    cat: "Collision Repair",
    ratio: "aspect-square",
  },
  {
    id: 4,
    src: IMG.detailing,
    title: "Final finishing pass",
    note: "Detailing stage",
    cat: "Detailing",
    ratio: "aspect-[4/5]",
  },
  {
    id: 5,
    src: IMG.paint,
    title: "Basecoat application in the booth",
    note: "Refinishing stage",
    cat: "Auto Body",
    ratio: "aspect-[16/10]",
  },
  {
    id: 6,
    src: IMG.facility,
    title: "Main repair floor",
    note: "Facility",
    cat: "Collision Repair",
    ratio: "aspect-[16/10]",
  },
  {
    id: 7,
    src: IMG.refinish,
    title: "Refinishing materials, measured",
    note: "Paint preparation",
    cat: "Auto Body",
    ratio: "aspect-square",
  },
  {
    id: 8,
    src: IMG.tow,
    title: "Collision-related transport",
    note: "Towing stage",
    cat: "Collision Repair",
    ratio: "aspect-[4/5]",
  },
  {
    id: 9,
    src: IMG.heroBay,
    title: "Vehicle staged for delivery",
    note: "Final quality review",
    cat: "Detailing",
    ratio: "aspect-[16/10]",
  },
];

const CATS: Cat[] = ["All Work", "Collision Repair", "Auto Body", "Detailing"];

export default function Gallery() {
  const [cat, setCat] = useState<Cat>("All Work");
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const visible =
    cat === "All Work" ? ITEMS : ITEMS.filter((i) => i.cat === cat);

  const step = useCallback(
    (dir: number) => {
      setOpen((prev) => {
        if (prev === null) return prev;
        const idx = visible.findIndex((i) => i.id === prev);
        const next = (idx + dir + visible.length) % visible.length;
        return visible[next].id;
      });
    },
    [visible],
  );

  /* keyboard + scroll lock */
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    lockScroll(true);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open, step]);

  const active = open !== null ? visible.find((i) => i.id === open) : undefined;
  const activeIdx = active ? visible.findIndex((i) => i.id === active.id) : -1;

  return (
    <section
      id="work"
      className="relative border-t border-line bg-paper py-24 lg:py-36"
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
              § 06 — Our Craftsmanship
            </span>
          </span>
          <header
            className="flex flex-col gap-8 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between"
            data-reveal
          >
            <div>
              <Eyebrow>Our Craftsmanship</Eyebrow>
              <h2 className="mt-7 max-w-[16ch] text-[clamp(2.1rem,4.6vw,4.1rem)] text-ink">
                See the Difference Precision Makes.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[14.5px] leading-[1.7] text-muted">
              <span className="eyebrow mb-2 block text-[10px] text-ink">
                Illustrative imagery
              </span>
              Photographs below illustrate the standard of work and environment
              at Woodcock Auto Body. They are not presented as specific customer
              projects.
            </p>
          </header>

          {/* filters */}
          <div
            className="no-scrollbar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0"
            role="tablist"
            aria-label="Gallery categories"
            data-reveal
          >
            {CATS.map((c) => {
              const count =
                c === "All Work"
                  ? ITEMS.length
                  : ITEMS.filter((i) => i.cat === c).length;
              const on = cat === c;
              return (
                <button
                  key={c}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setCat(c)}
                  className={cx(
                    "eyebrow shrink-0 rounded-[2px] border px-5 py-3 text-[10px] transition-all duration-300",
                    on
                      ? "border-oat bg-oat text-white"
                      : "border-line bg-paper text-muted hover:border-ink/30 hover:text-ink",
                  )}
                >
                  {c}
                  <span
                    className={cx(
                      "ml-2 font-mono text-[9px]",
                      on ? "text-white/60" : "text-muted/70",
                    )}
                  >
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>

          {/* masonry */}
          <div className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {visible.map((item) => (
              <figure
                key={item.id}
                className="group mb-5 break-inside-avoid overflow-hidden bg-soft"
              >
                <button
                  type="button"
                  onClick={() => setOpen(item.id)}
                  className="relative block w-full cursor-zoom-in overflow-hidden text-left"
                  aria-label={`Enlarge: ${item.title}`}
                >
                  <div className={cx("w-full overflow-hidden", item.ratio)}>
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <span className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/25" />
                  <span className="eyebrow absolute bottom-4 left-4 translate-y-2 bg-paper px-3 py-2 text-[9px] text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    View Plate
                  </span>
                  <span className="eyebrow absolute right-4 top-4 font-mono text-[10px] tracking-normal text-white/0 transition-colors duration-500 group-hover:text-white/90">
                    {String(item.id).padStart(2, "0")}
                  </span>
                </button>
                <figcaption className="flex items-baseline justify-between gap-4 border-t border-line bg-paper px-1 py-3">
                  <span className="text-[13.5px] leading-snug text-ink">
                    {item.title}
                  </span>
                  <span className="eyebrow shrink-0 text-[9px] text-muted">
                    {item.cat}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          {visible.length === 0 && (
            <div className="border border-dashed border-line px-6 py-20 text-center">
              <p className="eyebrow text-[10px] text-muted">
                No plates in this category
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ------------------------------------------------------- lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex flex-col bg-forest/97 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setOpen(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const d = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(d) > 55) step(d < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4 sm:px-8">
            <span className="eyebrow text-[10px] text-white/60">
              Plate {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(visible.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="eyebrow flex items-center gap-3 text-[10px] text-white/80 transition-colors hover:text-white"
            >
              Close
              <span className="flex h-8 w-8 items-center justify-center border border-white/30 text-[14px]">
                ✕
              </span>
            </button>
          </div>

          <div
            className="flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={active.id}
              src={active.src}
              alt={active.title}
              className="max-h-full max-w-full object-contain shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
            />
          </div>

          <div
            className="flex items-center justify-between gap-4 border-t border-white/15 px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="truncate font-display text-[16px] text-white sm:text-[18px]">
                {active.title}
              </p>
              <p className="eyebrow mt-1.5 text-[9px] text-white/45">
                {active.cat} · {active.note} · Illustrative imagery
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => step(-1)}
                className="flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-forest"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => step(1)}
                className="flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-forest"
              >
                →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
