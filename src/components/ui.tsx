import type { ReactNode } from "react";
import { scrollToId } from "../lib/smooth";

export const cx = (...a: Array<string | false | null | undefined>) =>
  a.filter(Boolean).join(" ");

export const PHONE_DISPLAY = "(845) 496-7598";
export const PHONE_HREF = "tel:+18454967598";
export const FAX_DISPLAY = "(845) 496-5733";
export const EMAIL = "woodauto@frontiernet.net";
export const ADDRESS_1 = "71 Woodcock Mountain Road";
export const ADDRESS_2 = "Washingtonville, NY 10992";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Woodcock+Auto+Body+71+Woodcock+Mountain+Road+Washingtonville+NY+10992";

/* ------------------------------------------------------------------ mark */

export function Mark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <rect
        x="0.75"
        y="0.75"
        width="42.5"
        height="42.5"
        fill="none"
        stroke="#283D32"
        strokeWidth="1.5"
      />
      <path
        d="M8 12.5 L15 31 L22 18 L29 31 L36 12.5"
        fill="none"
        stroke="#526B58"
        strokeWidth="2.6"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path d="M0.75 37.5 H43.25" stroke="#283D32" strokeWidth="1.5" />
    </svg>
  );
}

export function Wordmark({
  invert = false,
  compact = false,
}: {
  invert?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="flex items-center gap-3">
      <Mark className={compact ? "h-8 w-8" : "h-10 w-10"} />
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            "font-display font-bold tracking-[-0.03em]",
            compact ? "text-[15px]" : "text-[17px]",
            invert ? "text-white" : "text-ink",
          )}
        >
          WOODCOCK
        </span>
        <span
          className={cx(
            "eyebrow mt-[5px] text-[9px]",
            invert ? "text-white/55" : "text-muted",
          )}
        >
          AUTO BODY
        </span>
      </span>
    </span>
  );
}

/* --------------------------------------------------------------- eyebrow */

export function Eyebrow({
  children,
  className,
  invert = false,
}: {
  children: ReactNode;
  className?: string;
  invert?: boolean;
}) {
  return (
    <span
      className={cx(
        "eyebrow inline-flex items-center gap-3",
        invert ? "text-white/70" : "text-oat",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cx(
          "h-px w-9",
          invert ? "bg-white/40" : "bg-oat/70",
        )}
      />
      {children}
    </span>
  );
}

/* -------------------------------------------------------------- section */

export function Section({
  id,
  folio,
  label,
  children,
  className,
  innerClassName,
  tone = "paper",
  rail = true,
}: {
  id?: string;
  folio?: string;
  label?: string;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: "paper" | "soft" | "surface" | "forest";
  rail?: boolean;
}) {
  const bg =
    tone === "soft"
      ? "bg-soft"
      : tone === "surface"
        ? "bg-surface"
        : tone === "forest"
          ? "bg-forest text-white"
          : "bg-paper";
  const railColor =
    tone === "forest" ? "bg-white/15" : "bg-line";
  const labelColor =
    tone === "forest" ? "text-white/45" : "text-muted";

  return (
    <section id={id} className={cx("relative", bg, className)}>
      <div className="mx-auto w-full max-w-[1560px] px-5 sm:px-8 lg:px-14">
        <div className={cx("relative lg:pl-24", innerClassName)}>
          {rail && (
            <>
              <span
                aria-hidden="true"
                className={cx(
                  "absolute left-0 top-0 hidden h-full w-px lg:block",
                  railColor,
                )}
              />
              {folio && (
                <span
                  aria-hidden="true"
                  className={cx(
                    "absolute left-0 top-0 hidden h-full pl-4 lg:flex lg:items-start",
                    labelColor,
                  )}
                >
                  <span className="eyebrow rotate-180 text-[10px] tracking-[0.3em] [writing-mode:vertical-rl]">
                    § {folio}
                    {label ? ` — ${label}` : ""}
                  </span>
                </span>
              )}
            </>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- button */

type BtnProps = {
  children: ReactNode;
  href?: string;
  to?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost" | "light" | "onDark";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 10"
      className={cx("h-[9px] w-4", className)}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 5h14M10 1l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function Button({
  children,
  href,
  to,
  onClick,
  variant = "solid",
  className,
  type = "button",
  disabled,
}: BtnProps) {
  const base =
    "group relative inline-flex items-center justify-center gap-3 rounded-[2px] px-7 py-4 eyebrow text-[11px] transition-colors duration-300 disabled:opacity-50 disabled:pointer-events-none";
  const styles = {
    solid: "bg-oat text-white hover:bg-forest",
    ghost:
      "border border-ink/25 text-ink hover:bg-ink hover:text-white hover:border-ink",
    light:
      "border border-white/30 text-white hover:bg-white hover:text-forest",
    onDark: "bg-white text-forest hover:bg-oat hover:text-white",
  }[variant];

  const inner = (
    <>
      {children}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1.5" />
    </>
  );

  const cls = cx(base, styles, className);

  if (to) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={() => {
          onClick?.();
          scrollToId(to);
        }}
        className={cls}
      >
        {inner}
      </button>
    );
  }

  if (href) {
    const external = /^https?:/i.test(href);
    return (
      <a
        href={href}
        onClick={onClick}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls}
    >
      {inner}
    </button>
  );
}

/* ---------------------------------------------------------------- misc */

export function StatRule() {
  return <span aria-hidden="true" className="hairline block w-full" data-rule />;
}
