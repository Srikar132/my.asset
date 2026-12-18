import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./Button";
import { focusRing } from "./styles";

export { Button, focusRing };

/** Circular arrow used on cards. Decorative: the card itself is the link. */
export function ArrowCircle({ tone = "page" }: { tone?: "page" | "panel" }) {
  const toneClass =
    tone === "page"
      ? "border-fg/20 text-fg group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand"
      : "border-on-panel/25 text-on-panel group-hover:border-flair group-hover:bg-flair group-hover:text-on-flair";

  return (
    <span
      aria-hidden="true"
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border transition duration-300 ${toneClass}`}
    >
      <ArrowUpRight className="size-5" />
    </span>
  );
}

export function Tag({ children, tone = "page" }: { children: ReactNode; tone?: "page" | "panel" | "highlight" }) {
  const tones = {
    page: "border border-fg/20 text-fg",
    panel: "border border-on-panel/25 text-on-panel",
    highlight: "bg-flair text-on-flair",
  };

  return (
    <span className={`inline-flex h-8 items-center rounded-full px-3.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-3">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-4xl font-bold tracking-tight text-balance text-fg sm:text-6xl">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

const fieldClass = `w-full rounded-2xl border border-fg/25 bg-card px-5 text-base text-fg placeholder:text-muted transition-colors focus:border-fg ${focusRing}`;

export function Field({
  id,
  label,
  multiline,
  ...props
}: {
  id: string;
  label: string;
  multiline?: boolean;
  name?: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-fg">
        {label}
      </label>
      {multiline ? (
        <textarea id={id} rows={5} className={`${fieldClass} resize-none py-4`} {...props} />
      ) : (
        <input id={id} className={`${fieldClass} h-14`} {...props} />
      )}
    </div>
  );
}
