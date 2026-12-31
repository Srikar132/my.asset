"use client";

import { useEffect } from "react";

const KEY = "preview:accent";

/**
 * Only hex or a plain color name. `CSS.supports` alone is not enough: it accepts any `var()`
 * expression, which could carry a `url()` into a `background` and call out to another site.
 */
const isColor = (value: string) =>
  /^(#([0-9a-f]{3}|[0-9a-f]{6})|[a-z]+)$/i.test(value) && CSS.supports("color", value);

/** Black or white, whichever reads better on the given color. */
function textOn(color: string) {
  const ctx = document.createElement("canvas").getContext("2d");
  if (!ctx) return "#0e0e10";
  ctx.fillStyle = color; // Normalises any CSS color to #rrggbb.
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(String(ctx.fillStyle).slice(i, i + 2), 16) / 255);
  const [lr, lg, lb] = [r, g, b].map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb > 0.18 ? "#0e0e10" : "#ffffff";
}

/**
 * Try another accent color without editing code: `?color=ff7a59` (or a name like `?color=orange`).
 * Lasts until the tab closes; `?color=reset` goes back to the default.
 */
export default function ColorPreview() {
  useEffect(() => {
    let value = new URLSearchParams(window.location.search).get("color")?.trim() ?? "";
    // A literal "#" would start the URL fragment, so bare hex is accepted.
    if (/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) value = `#${value}`;

    try {
      if (value === "reset") return sessionStorage.removeItem(KEY);
      if (isColor(value)) sessionStorage.setItem(KEY, value);
      else value = sessionStorage.getItem(KEY) ?? "";
    } catch {
      // Storage blocked: the color still applies to this page load.
    }
    if (!isColor(value)) return;

    const { style } = document.documentElement;
    for (const name of ["brand", "flair", "pop"]) style.setProperty(`--color-${name}`, value);
    for (const name of ["brand", "flair"]) style.setProperty(`--color-on-${name}`, textOn(value));
  }, []);

  return null;
}
