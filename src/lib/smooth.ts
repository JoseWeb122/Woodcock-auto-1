import type Lenis from "lenis";

let instance: Lenis | null = null;

export function registerLenis(l: Lenis | null) {
  instance = l;
}

export function reducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Smooth-scroll to a page section, offset for the sticky header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = -74;
  if (instance && !reducedMotion()) {
    instance.scrollTo(el, { offset, duration: 1.15 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  }
}

/** Lock page scrolling (modals, drawers) while pausing smooth scroll. */
export function lockScroll(locked: boolean) {
  if (typeof document === "undefined") return;
  if (locked) {
    instance?.stop();
    document.body.style.overflow = "hidden";
  } else {
    instance?.start();
    document.body.style.overflow = "";
  }
}

export function scrollToSelector(selector: string) {
  const el = document.querySelector(selector);
  if (!el) return;
  const offset = -74;
  if (instance && !reducedMotion()) {
    instance.scrollTo(el as HTMLElement, { offset, duration: 1.15 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
  }
}
