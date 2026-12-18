"use client";

import Link from "next/link";
import type { ComponentProps, MouseEventHandler, ReactNode } from "react";
import { focusRing } from "./styles";
import { useFlair } from "./useFlair";

// `button` is the resting look plus the label color once the flair covers it.
const variants = {
  primary: {
    button: "border-brand bg-brand text-on-brand hover:text-brand focus-visible:text-brand",
    flair: "bg-page",
  },
  outline: {
    button: "border-fg/50 text-fg hover:border-brand hover:text-on-brand focus-visible:border-brand focus-visible:text-on-brand",
    flair: "bg-brand",
  },
  // For use on top of a brand or panel surface.
  contrast: {
    button: "border-page bg-page text-fg hover:border-flair hover:text-on-flair focus-visible:border-flair focus-visible:text-on-flair",
    flair: "bg-flair",
  },
  ghost: {
    button: "border-transparent text-muted hover:text-fg focus-visible:text-fg",
    flair: "bg-fg/10",
  },
};

const sizes = {
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-9 text-base",
};

const base = `relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border font-semibold whitespace-nowrap transition-[color,border-color,scale] duration-200 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 ${focusRing}`;

type ButtonProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  /** Click handler for the link variant (used when `href` is set). */
  onLinkClick?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
} & Omit<ComponentProps<"button">, "children" | "ref">;

export function Button({
  variant = "primary",
  size = "lg",
  href,
  onLinkClick,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const { rootRef, flairRef } = useFlair();
  const classes = `${base} ${variants[variant].button} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span
        ref={flairRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-top-left"
        style={{ transform: "scale(0)" }}
      >
        <span
          className={`absolute top-0 left-0 block aspect-square w-[240%] -translate-1/2 rounded-full ${variants[variant].flair}`}
        />
      </span>
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <Link
        ref={rootRef}
        href={href}
        className={classes}
        onClick={onLinkClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </Link>
    );
  }

  return (
    <button ref={rootRef} type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
