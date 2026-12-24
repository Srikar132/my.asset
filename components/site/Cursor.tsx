"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const INTERACTIVE = "a, button, [role='button'], [role='tab'], summary, label";
/** Text fields keep the native I-beam, so the arrow steps aside over them. */
const TEXT_FIELD = "input, textarea, select, [contenteditable='true']";

/**
 * Custom arrow pointer. Mouse only: touch devices never see it, and the native cursor
 * is hidden only once this one is on screen.
 */
export default function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const root = rootRef.current;
    const arrow = arrowRef.current;
    if (!root || !arrow) return;
    const mm = gsap.matchMedia();

    mm.add(
      { fine: "(hover: hover) and (pointer: fine)", reduce: "(prefers-reduced-motion: reduce)" },
      (context) => {
        const { fine, reduce } = context.conditions!;
        if (!fine) return;

        const html = document.documentElement;
        // Short on purpose: long enough to smooth the motion, too short to feel like lag.
        const follow = { duration: reduce ? 0 : 0.12, ease: "power3.out" };
        const xTo = gsap.quickTo(root, "x", follow);
        const yTo = gsap.quickTo(root, "y", follow);
        const scaleTo = gsap.quickTo(arrow, "scale", { duration: reduce ? 0 : 0.25, ease: "power3.out" });

        let visible = false;
        let hovering = false;
        let pressed = false;

        const resize = () => scaleTo(pressed ? 0.8 : hovering ? 1.35 : 1);
        const show = (on: boolean) => {
          visible = on;
          gsap.set(root, { autoAlpha: on ? 1 : 0 });
          html.classList.toggle("has-cursor", on);
        };

        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return show(false);
          const target = e.target as Element;
          if (target.closest(TEXT_FIELD)) return show(false);
          if (!visible) {
            // Start under the pointer instead of flying in from the corner.
            xTo(e.clientX, e.clientX);
            yTo(e.clientY, e.clientY);
            show(true);
            return;
          }
          xTo(e.clientX);
          yTo(e.clientY);
        };
        const over = (e: PointerEvent) => {
          hovering = !!(e.target as Element).closest(INTERACTIVE);
          resize();
        };
        const down = () => {
          pressed = true;
          resize();
        };
        const up = () => {
          pressed = false;
          resize();
        };
        const leave = () => show(false);

        window.addEventListener("pointermove", move, { passive: true });
        window.addEventListener("pointerover", over, { passive: true });
        window.addEventListener("pointerdown", down, { passive: true });
        window.addEventListener("pointerup", up, { passive: true });
        html.addEventListener("pointerleave", leave);

        return () => {
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerover", over);
          window.removeEventListener("pointerdown", down);
          window.removeEventListener("pointerup", up);
          html.removeEventListener("pointerleave", leave);
          show(false);
        };
      },
    );

    return () => mm.revert();
  });

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="pointer-events-none invisible fixed top-0 left-0 z-[9999] will-change-transform"
    >
      {/* The tip sits at the SVG's top-left corner, which is the real pointer position. */}
      <svg ref={arrowRef} width="22" height="22" viewBox="0 0 22 22" className="block origin-top-left">
        <path
          d="M1.5 1.5 L20 8.6 L11.8 11.8 L8.6 20 Z"
          className="fill-brand stroke-page"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
