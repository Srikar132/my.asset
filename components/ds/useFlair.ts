"use client";

import { useCallback, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const toPercent = (value: number, size: number) => gsap.utils.clamp(0, 100, (value / size) * 100);

/** Pushes the exit point past the edge when the pointer leaves close to it. */
const overshoot = (value: number) => (value > 90 ? value + 20 : value < 10 ? value - 20 : value);

/**
 * A circle that grows from where the pointer enters, follows it, and shrinks
 * towards where it leaves. Keyboard focus grows it from the center.
 * Based on the GSAP "flair" button demo.
 */
export function useFlair() {
  const root = useRef<HTMLElement | null>(null);
  const flairRef = useRef<HTMLSpanElement>(null);

  // One callback ref that fits both <button> and <a>.
  const rootRef = useCallback((element: HTMLElement | null) => {
    root.current = element;
  }, []);

  useGSAP(
    () => {
      const button = root.current;
      const flair = flairRef.current;
      if (!button || !flair) return;

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      const time = (seconds: number) => (reducedMotion.matches ? 0 : seconds);

      const animate = (vars: gsap.TweenVars, seconds: number) =>
        gsap.to(flair, { ...vars, duration: time(seconds), ease: "power2.out", overwrite: "auto" });

      const position = ({ clientX, clientY }: PointerEvent) => {
        const { left, top, width, height } = button.getBoundingClientRect();
        return { xPercent: toPercent(clientX - left, width), yPercent: toPercent(clientY - top, height) };
      };

      // Touch has no hover, so the flair would stay stuck after a tap.
      const onEnter = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        gsap.set(flair, position(event));
        animate({ scale: 1 }, 0.4);
      };

      const onMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        animate(position(event), 0.4);
      };

      const onLeave = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        const { xPercent, yPercent } = position(event);
        gsap.killTweensOf(flair);
        animate({ xPercent: overshoot(xPercent), yPercent: overshoot(yPercent), scale: 0 }, 0.3);
      };

      const onFocus = () => {
        if (!button.matches(":focus-visible")) return;
        gsap.set(flair, { xPercent: 50, yPercent: 50 });
        animate({ scale: 1 }, 0.4);
      };

      const onBlur = () => {
        if (!button.matches(":hover")) animate({ scale: 0 }, 0.3);
      };

      gsap.set(flair, { scale: 0, transformOrigin: "0 0" });

      button.addEventListener("pointerenter", onEnter);
      button.addEventListener("pointermove", onMove);
      button.addEventListener("pointerleave", onLeave);
      button.addEventListener("focus", onFocus);
      button.addEventListener("blur", onBlur);

      return () => {
        button.removeEventListener("pointerenter", onEnter);
        button.removeEventListener("pointermove", onMove);
        button.removeEventListener("pointerleave", onLeave);
        button.removeEventListener("focus", onFocus);
        button.removeEventListener("blur", onBlur);
        gsap.killTweensOf(flair);
      };
    },
    { scope: flairRef },
  );

  return { rootRef, flairRef };
}
