import { useRef, useState, type FormEvent } from "react";
import {
  Button,
  Eyebrow,
  FAX_DISPLAY,
  PHONE_DISPLAY,
  PHONE_HREF,
  Section,
  cx,
} from "./ui";

type Fields = {
  name: string;
  phone: string;
  email: string;
  year: string;
  make: string;
  model: string;
  service: string;
  damage: string;
  contact: string;
};

const EMPTY: Fields = {
  name: "",
  phone: "",
  email: "",
  year: "",
  make: "",
  model: "",
  service: "",
  damage: "",
  contact: "",
};

const SERVICES = [
  "Collision Repair",
  "Auto Body Repair",
  "Detailing",
  "Towing",
  "Other",
];

const CONTACT_METHODS = ["Phone call", "Text message", "Email"];

type Errors = Partial<Record<keyof Fields, string>>;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Please enter your full name.";
  if (!f.phone.trim()) e.phone = "A phone number is required.";
  else if (!/^[+()\d\s.-]{7,}$/.test(f.phone.trim()))
    e.phone = "Enter a valid phone number.";
  if (!f.email.trim()) e.email = "An email address is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()))
    e.email = "Enter a valid email address.";
  if (!f.year.trim()) e.year = "Required.";
  else if (!/^\d{4}$/.test(f.year.trim())) e.year = "4 digits.";
  if (!f.make.trim()) e.make = "Required.";
  if (!f.model.trim()) e.model = "Required.";
  if (!f.service) e.service = "Select a service.";
  if (!f.damage.trim()) e.damage = "Please describe the damage.";
  else if (f.damage.trim().length < 12)
    e.damage = "Add a little more detail (12 characters minimum).";
  if (!f.contact) e.contact = "Select a contact method.";
  return e;
}

export default function EstimateForm() {
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [file, setFile] = useState<{ name: string; url: string } | null>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [ref, setRef] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const set = (k: keyof Fields, v: string) => {
    setF((prev) => ({ ...prev, [k]: v }));
    if (touched[k]) {
      const next = validate({ ...f, [k]: v });
      setErrors((e) => ({ ...e, [k]: next[k] }));
    }
  };

  const blur = (k: keyof Fields) => {
    setTouched((t) => ({ ...t, [k]: true }));
    const next = validate(f);
    setErrors((e) => ({ ...e, [k]: next[k] }));
  };

  const onPick = (list: FileList | null) => {
    const file0 = list && list[0];
    if (!file0) return;
    setFileErr(null);
    if (!file0.type.startsWith("image/")) {
      setFileErr("Please choose an image file (JPG or PNG).");
      return;
    }
    if (file0.size > 8 * 1024 * 1024) {
      setFileErr("Image is over 8 MB — please choose a smaller file.");
      return;
    }
    if (file) URL.revokeObjectURL(file.url);
    setFile({ name: file0.name, url: URL.createObjectURL(file0) });
  };

  const removeFile = () => {
    if (file) URL.revokeObjectURL(file.url);
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    setTouched({
      name: true,
      phone: true,
      email: true,
      year: true,
      make: true,
      model: true,
      service: true,
      damage: true,
      contact: true,
    });
    if (Object.keys(e).length) {
      setStatus("error");
      const first = document.querySelector<HTMLElement>("[data-invalid='true']");
      first?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    setStatus("loading");
    /* --------------------------------------------------------------
       INTEGRATION POINT: replace this timeout with the live endpoint
       POST /api/estimates. Nothing is transmitted in this prototype. */
    window.setTimeout(() => {
      setRef(
        `WAB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      );
      setStatus("success");
    }, 1500);
  };

  const reset = () => {
    setF(EMPTY);
    setErrors({});
    setTouched({});
    removeFile();
    setStatus("idle");
  };

  const labelCls = "eyebrow mb-2.5 flex items-center gap-2 text-[9px] text-muted";
  const req = (
    <span className="h-1.5 w-1.5 shrink-0 bg-oat" aria-hidden="true" />
  );

  if (status === "success") {
    return (
      <Section
        id="estimate"
        folio="10"
        label="Request an Estimate"
        tone="surface"
        className="border-t border-line py-24 lg:py-36"
      >
        <div className="mx-auto max-w-[760px] border border-line bg-paper p-8 text-center sm:p-14">
          <span className="mx-auto flex h-14 w-14 items-center justify-center bg-oat text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-7 w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <path d="m5 12.5 4.5 4.5L19 7" />
            </svg>
          </span>
          <p className="eyebrow mt-7 text-[10px] text-oat">
            Request recorded · {ref}
          </p>
          <h2 className="mt-5 text-[clamp(1.8rem,3.4vw,2.8rem)] text-ink">
            Your estimate request has been captured.
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[15.5px] leading-[1.75] text-muted">
            This is a frontend prototype: the form has been validated and a
            reference generated locally, but{" "}
            <strong className="font-medium text-ink">
              no information has been transmitted to Woodcock Auto Body
            </strong>
            . In production this request would be sent to the shop's estimate
            desk.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={PHONE_HREF}>Call {PHONE_DISPLAY}</Button>
            <Button variant="ghost" onClick={reset}>
              Submit Another Request
            </Button>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section
      id="estimate"
      folio="10"
      label="Request an Estimate"
      tone="surface"
      className="border-t border-line py-24 lg:py-36"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* intro column */}
        <div className="lg:col-span-5" data-reveal>
          <Eyebrow>Request an Estimate</Eyebrow>
          <h2 className="mt-7 max-w-[14ch] text-[clamp(2.1rem,4.4vw,3.7rem)] text-ink">
            Let's Get Your Vehicle Back to Its Best.
          </h2>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-[1.78] text-muted">
            Tell us a little about your vehicle and the damage, and our team
            can help you take the next step.
          </p>

          <a
            href={PHONE_HREF}
            className="group mt-9 flex items-center justify-between gap-6 border border-line bg-paper px-6 py-6 transition-colors duration-300 hover:border-oat"
          >
            <span>
              <span className="eyebrow block text-[9px] text-oat">
                24/7 Towing · Click to call
              </span>
              <span className="mt-2 block font-display text-[clamp(1.4rem,2.6vw,2rem)] font-semibold tracking-[-0.03em] text-ink">
                {PHONE_DISPLAY}
              </span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-oat text-white transition-transform duration-300 group-hover:-translate-y-1">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path
                  d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6L16.5 13l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>

          <dl className="mt-8 border-t border-line">
            {[
              ["Shop hours", "Monday – Friday · 8:00 AM – 5:00 PM"],
              ["Towing", "24 hours · 7 days"],
              ["Fax", FAX_DISPLAY],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-line py-3.5"
              >
                <dt className="eyebrow text-[9px] text-muted">{k}</dt>
                <dd className="font-mono text-[13px] text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* form */}
        <div className="lg:col-span-7" data-reveal>
          <form
            noValidate
            onSubmit={submit}
            className="border border-line bg-paper p-6 sm:p-9"
          >
            <div className="flex items-center justify-between border-b border-line pb-5">
              <span className="eyebrow text-[10px] text-ink">
                Estimate Request Form
              </span>
              <span className="eyebrow text-[9px] text-muted">
                <span className="mr-1.5 inline-block h-1.5 w-1.5 bg-oat align-middle" />
                Required field
              </span>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
              <Field
                id="name"
                label="Full Name"
                required
                error={errors.name}
                touched={touched.name}
                value={f.name}
                onChange={(v) => set("name", v)}
                onBlur={() => blur("name")}
                autoComplete="name"
                placeholder="Jane Doe"
              />
              <Field
                id="phone"
                label="Phone Number"
                required
                type="tel"
                error={errors.phone}
                touched={touched.phone}
                value={f.phone}
                onChange={(v) => set("phone", v)}
                onBlur={() => blur("phone")}
                autoComplete="tel"
                placeholder="(845) 000-0000"
              />
              <div className="sm:col-span-2">
                <Field
                  id="email"
                  label="Email Address"
                  required
                  type="email"
                  error={errors.email}
                  touched={touched.email}
                  value={f.email}
                  onChange={(v) => set("email", v)}
                  onBlur={() => blur("email")}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </div>

              <Field
                id="year"
                label="Vehicle Year"
                required
                inputMode="numeric"
                error={errors.year}
                touched={touched.year}
                value={f.year}
                onChange={(v) => set("year", v.replace(/[^\d]/g, "").slice(0, 4))}
                onBlur={() => blur("year")}
                placeholder="2019"
              />
              <Field
                id="make"
                label="Vehicle Make"
                required
                error={errors.make}
                touched={touched.make}
                value={f.make}
                onChange={(v) => set("make", v)}
                onBlur={() => blur("make")}
                placeholder="Honda"
              />
              <div className="sm:col-span-2">
                <Field
                  id="model"
                  label="Vehicle Model"
                  required
                  error={errors.model}
                  touched={touched.model}
                  value={f.model}
                  onChange={(v) => set("model", v)}
                  onBlur={() => blur("model")}
                  placeholder="Accord"
                />
              </div>

              <Select
                id="service"
                label="Service Required"
                required
                value={f.service}
                onChange={(v) => set("service", v)}
                onBlur={() => blur("service")}
                error={errors.service}
                touched={touched.service}
                options={SERVICES}
                placeholder="Select a service"
              />
              <Select
                id="contact-method"
                label="Preferred Contact Method"
                required
                value={f.contact}
                onChange={(v) => set("contact", v)}
                onBlur={() => blur("contact")}
                error={errors.contact}
                touched={touched.contact}
                options={CONTACT_METHODS}
                placeholder="Select one"
              />

              <div className="sm:col-span-2">
                <label htmlFor="damage" className={labelCls}>
                  {req} Brief Description of Vehicle Damage
                </label>
                <textarea
                  id="damage"
                  rows={4}
                  className={cx(
                    "field resize-y",
                    errors.damage && touched.damage && "field-error",
                  )}
                  placeholder="Rear quarter panel and bumper cover damage, vehicle drivable…"
                  value={f.damage}
                  onChange={(e) => set("damage", e.target.value)}
                  onBlur={() => blur("damage")}
                  aria-invalid={!!(errors.damage && touched.damage)}
                />
                <div className="flex items-start justify-between gap-4">
                  <div>
                    {errors.damage && touched.damage && (
                      <span className="eyebrow mt-2 block text-[9px] text-[#a8462f]">
                        {errors.damage}
                      </span>
                    )}
                  </div>
                  <span className="eyebrow mt-2 text-[9px] text-muted">
                    {f.damage.length} chars
                  </span>
                </div>
              </div>

              {/* upload */}
              <div className="sm:col-span-2">
                <span className={labelCls}>
                  <span
                    className="h-1.5 w-1.5 shrink-0 bg-oat"
                    aria-hidden="true"
                  />
                  Vehicle Damage Photos (optional)
                </span>

                {!file ? (
                  <label
                    htmlFor="photos"
                    className="flex cursor-pointer flex-col items-center justify-center gap-3 border border-dashed border-line bg-surface px-6 py-9 text-center transition-colors duration-300 hover:border-oat hover:bg-paper"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 text-oat"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="1" />
                      <path d="m3 16 5-4 4 3 3-2 6 5" />
                      <circle cx="8.5" cy="9.5" r="1.4" />
                    </svg>
                    <span className="eyebrow text-[10px] text-ink">
                      Add damage photo
                    </span>
                    <span className="text-[13px] text-muted">
                      JPG or PNG · up to 8 MB
                    </span>
                    <input
                      ref={inputRef}
                      id="photos"
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => onPick(e.target.files)}
                    />
                  </label>
                ) : (
                  <div className="flex items-center gap-4 border border-line bg-surface p-4">
                    <img
                      src={file.url}
                      alt="Uploaded damage preview"
                      className="h-20 w-24 shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[14px] text-ink">
                        {file.name}
                      </p>
                      <p className="eyebrow mt-1.5 text-[9px] text-oat">
                        Ready to attach
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="eyebrow shrink-0 border border-line bg-paper px-4 py-2.5 text-[9px] text-muted transition-colors hover:border-[#a8462f] hover:text-[#a8462f]"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {fileErr && (
                  <span className="eyebrow mt-2 block text-[9px] text-[#a8462f]">
                    {fileErr}
                  </span>
                )}
              </div>
            </div>

            {status === "error" && (
              <div
                role="alert"
                className="mt-7 border-l-2 border-[#a8462f] bg-[#fdf7f5] px-4 py-3.5"
              >
                <p className="eyebrow text-[9px] text-[#a8462f]">
                  Check the highlighted fields
                </p>
                <p className="mt-1.5 text-[14px] text-ink">
                  Some required information is missing or invalid. Your entries
                  have been kept.
                </p>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-5 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[40ch] text-[12.5px] leading-relaxed text-muted">
                Frontend prototype — submitting simulates the request locally
                and does not send your details to the shop.
              </p>
              <button
                type="submit"
                disabled={status === "loading"}
                className="eyebrow group relative inline-flex items-center justify-center gap-3 rounded-[2px] bg-oat px-8 py-4 text-[11px] text-white transition-colors duration-300 hover:bg-forest disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Submitting…
                  </>
                ) : (
                  <>
                    Submit Estimate Request
                    <svg
                      viewBox="0 0 16 10"
                      className="h-[9px] w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 5h14M10 1l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------ sub fields */

type FieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  error?: string;
  touched?: boolean;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
};

function Field({
  id,
  label,
  value,
  onChange,
  onBlur,
  error,
  touched,
  required,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: FieldProps) {
  const bad = !!(error && touched);
  return (
    <div data-invalid={bad ? "true" : undefined}>
      <label htmlFor={id} className="eyebrow mb-2.5 flex items-center gap-2 text-[9px] text-muted">
        {required && (
          <span className="h-1.5 w-1.5 shrink-0 bg-oat" aria-hidden="true" />
        )}
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={bad}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cx("field", bad && "field-error")}
      />
      {bad && (
        <span className="eyebrow mt-2 block text-[9px] text-[#a8462f]">
          {error}
        </span>
      )}
    </div>
  );
}

type SelectProps = {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  options: string[];
  placeholder: string;
  error?: string;
  touched?: boolean;
  required?: boolean;
};

function Select({
  id,
  label,
  value,
  onChange,
  onBlur,
  options,
  placeholder,
  error,
  touched,
  required,
}: SelectProps) {
  const bad = !!(error && touched);
  return (
    <div data-invalid={bad ? "true" : undefined}>
      <label htmlFor={id} className="eyebrow mb-2.5 flex items-center gap-2 text-[9px] text-muted">
        {required && (
          <span className="h-1.5 w-1.5 shrink-0 bg-oat" aria-hidden="true" />
        )}
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={bad}
        className={cx("field select-arrow", bad && "field-error")}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {bad && (
        <span className="eyebrow mt-2 block text-[9px] text-[#a8462f]">
          {error}
        </span>
      )}
    </div>
  );
}
