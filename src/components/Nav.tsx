import { useEffect, useRef, useState } from "react";
import { lockScroll, scrollToId } from "../lib/smooth";
import {
  Button,
  PHONE_DISPLAY,
  PHONE_HREF,
  Wordmark,
  cx,
} from "./ui";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "work", label: "Our Work" },
  { id: "about", label: "About Us" },
  { id: "why", label: "Why Woodcock" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });
  const navRef = useRef<HTMLElement | null>(null);
  const linksRef = useRef<HTMLDivElement | null>(null);

  /* sticky shadow state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* active section tracking */
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean,
    ) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  /* measure the active underline */
  useEffect(() => {
    const measure = () => {
      const container = linksRef.current;
      if (!container) return;
      const el = container.querySelector<HTMLElement>(
        `[data-link="${active}"]`,
      );
      if (!el) return;
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, open]);

  /* lock page scroll while the drawer is open */
  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  /* escape closes the drawer */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 260 : 0);
  };

  return (
    <>
      <header
        ref={navRef}
        className={cx(
          "fixed inset-x-0 top-0 z-50 border-b bg-paper/95 backdrop-blur-md transition-[border-color,box-shadow] duration-500",
          scrolled
            ? "border-line shadow-[0_1px_20px_rgba(36,39,37,0.06)]"
            : "border-line/70",
        )}
      >
        <div className="mx-auto flex h-[74px] w-full max-w-[1560px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              go("home");
            }}
            aria-label="Woodcock Auto Body — home"
            className="shrink-0"
          >
            <Wordmark compact />
          </a>

          {/* centre nav */}
          <div
            ref={linksRef}
            className="relative hidden items-center gap-7 xl:flex"
          >
            {LINKS.map((l) => (
              <button
                key={l.id}
                data-link={l.id}
                type="button"
                onClick={() => go(l.id)}
                className={cx(
                  "relative py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors duration-300",
                  active === l.id
                    ? "text-ink"
                    : "text-muted hover:text-ink",
                )}
              >
                {l.label}
              </button>
            ))}
            <span
              aria-hidden="true"
              className="absolute -bottom-[1px] h-[2px] bg-oat transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ left: indicator.left, width: indicator.width }}
            />
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2.5 text-[13px] font-medium text-ink transition-colors hover:text-oat md:flex"
            >
              <span className="eyebrow text-[9px] text-muted">24/7 Towing</span>
              <span className="font-mono tabular-nums tracking-tight">
                {PHONE_DISPLAY}
              </span>
            </a>

            <span className="hidden sm:block">
              <Button to="estimate" className="px-5! py-3!">
                Request an Estimate
              </Button>
            </span>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-10 w-10 items-center justify-center rounded-[2px] border border-line xl:hidden"
            >
              <span
                className={cx(
                  "absolute h-px w-4 bg-ink transition-all duration-300",
                  open ? "translate-y-0 rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={cx(
                  "absolute h-px w-4 bg-ink transition-all duration-300",
                  open ? "translate-y-0 -rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------ mobile drawer */}
      <div
        className={cx(
          "fixed inset-0 z-40 bg-paper transition-[opacity,visibility] duration-500 xl:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="graph-paper absolute inset-0 opacity-70" />
        <div className="relative flex h-full flex-col justify-between px-5 pb-8 pt-[104px] sm:px-8">
          <nav className="flex flex-col">
            {LINKS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                onClick={() => go(l.id)}
                className={cx(
                  "group flex items-baseline gap-5 border-b border-line py-5 text-left transition-all duration-500",
                  open
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0",
                )}
                style={{
                  transitionDelay: `${80 + i * 55}ms`,
                  transitionProperty: "transform, opacity",
                }}
              >
                <span className="eyebrow w-8 text-[10px] text-oat">
                  0{i + 1}
                </span>
                <span className="font-display text-[30px] font-semibold tracking-[-0.03em] text-ink">
                  {l.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <a
              href={PHONE_HREF}
              className="flex items-center justify-between border border-line bg-white px-5 py-4"
            >
              <span className="eyebrow text-[10px] text-muted">
                24/7 Towing
              </span>
              <span className="font-mono text-[15px] text-ink">
                {PHONE_DISPLAY}
              </span>
            </a>
            <Button
              to="estimate"
              onClick={() => setOpen(false)}
              className="w-full"
            >
              Request an Estimate
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
