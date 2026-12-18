"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type MouseEvent, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import LeftBrace from "@/components/LeftBrace";
import RightBrace from "@/components/RightBrace";
import { useLenis } from "@/providers/ScrollSmoothProvider";

gsap.registerPlugin(ScrambleTextPlugin, DrawSVGPlugin, ScrollTrigger);

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#";

type Transition = {
  /** Plays the transition, then goes to `href` (a route, a #section on this page, or both). */
  navigate: (href: string, label: string) => void;
  /** Click handler for a link: runs the transition, but leaves new-tab and modified clicks alone. */
  onLinkClick: (href: string, label: string) => (event: MouseEvent<HTMLAnchorElement>) => void;
};

const TransitionContext = createContext<Transition | null>(null);

export function usePageTransition() {
  const value = useContext(TransitionContext);
  if (!value) throw new Error("usePageTransition must be used inside TransitionProvider");
  return value;
}

export default function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  const overlayRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const sizerRef = useRef<HTMLSpanElement>(null);
  const bracesRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const running = useRef(false);

  // Refs so `navigate` always sees the latest values without changing identity.
  const pathnameRef = useRef(pathname);
  const lenisRef = useRef(lenis);
  useEffect(() => {
    pathnameRef.current = pathname;
    lenisRef.current = lenis;
  }, [pathname, lenis]);

  const navigate = useCallback(
    (href: string, label: string) => {
      const url = new URL(href, window.location.origin);
      const samePage = url.pathname === pathnameRef.current;

      const go = async () => {
        if (!samePage) {
          router.push(url.pathname + url.search + url.hash);
          // Wait for the new route to render (with a safety limit).
          const started = performance.now();
          while (pathnameRef.current !== url.pathname && performance.now() - started < 2500) {
            await new Promise((resolve) => requestAnimationFrame(resolve));
          }
        }
        // Lenis is stopped during the transition, so the jump must be forced.
        const jump = (target: HTMLElement | number) => {
          if (lenisRef.current) lenisRef.current.scrollTo(target, { immediate: true, force: true });
          else window.scrollTo(0, typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY);
        };
        if (!url.hash) {
          jump(0);
          return;
        }
        // After a route change the section may mount a moment later.
        const started = performance.now();
        let target = document.querySelector<HTMLElement>(url.hash);
        while (!target && performance.now() - started < 1500) {
          await new Promise((resolve) => requestAnimationFrame(resolve));
          target = document.querySelector<HTMLElement>(url.hash);
        }
        // Let pinned/sticky sections finish measuring, then jump.
        ScrollTrigger.refresh();
        await new Promise((resolve) => requestAnimationFrame(resolve));
        jump(target ?? 0);
      };

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const overlay = overlayRef.current;
      const labelEl = labelRef.current;
      const sizerEl = sizerRef.current;
      const bracePaths = bracesRef.current?.querySelectorAll("path");
      if (reduceMotion || !overlay || !labelEl || !sizerEl || !bracePaths) {
        void go();
        return;
      }
      if (running.current) return;
      running.current = true;

      const play = (build: (tl: gsap.core.Timeline) => void) =>
        new Promise<void>((resolve) => build(gsap.timeline({ onComplete: resolve })));

      void (async () => {
        lenisRef.current?.stop();
        document.documentElement.dataset.transitioning = "true";
        if (statusRef.current) statusRef.current.textContent = `Loading ${label}`;
        // The sizer holds the final width so the braces do not move while the text scrambles.
        sizerEl.textContent = label;
        labelEl.textContent = "";
        gsap.set(bracePaths, { drawSVG: "0%" });
        gsap.set(overlay, { visibility: "visible", pointerEvents: "auto", scaleY: 0, transformOrigin: "50% 50%" });
        gsap.set(labelEl, { autoAlpha: 1 });

        // Open: the screen grows out from a line through the center, then the braces
        // draw around the name while it scrambles in. Only transforms, so it stays smooth.
        await play((tl) =>
          tl
            .to(overlay, { scaleY: 1, duration: 0.75, ease: "expo.inOut" })
            .to(bracePaths, { drawSVG: "100%", duration: 0.6, ease: "power3.inOut" }, "-=0.2")
            .to(
              labelEl,
              { duration: 0.7, scrambleText: { text: label, chars: SCRAMBLE_CHARS, speed: 0.6, revealDelay: 0.1 } },
              "<",
            )
            .to({}, { duration: 0.15 }),
        );

        await go();
        // Give the new page a moment to paint before revealing it, so the close stays smooth.
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
        await new Promise((resolve) => setTimeout(resolve, 120));

        // Close: content out, then the screen collapses back into the center line.
        await play((tl) =>
          tl
            .to([labelEl, ...bracePaths], { autoAlpha: 0, duration: 0.2, ease: "power2.in" })
            .to(overlay, { scaleY: 0, duration: 0.7, ease: "expo.inOut" }, "-=0.05"),
        );

        gsap.set(overlay, { visibility: "hidden", pointerEvents: "none" });
        gsap.set(bracePaths, { autoAlpha: 1 });
        lenisRef.current?.start();
        running.current = false;
        delete document.documentElement.dataset.transitioning;
        window.dispatchEvent(new Event("transition:done"));
      })();
    },
    [router],
  );

  const value = useMemo<Transition>(
    () => ({
      navigate,
      onLinkClick: (href, label) => (event) => {
        // Let the browser handle new-tab and modified clicks.
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(href, label);
      },
    }),
    [navigate],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="fixed inset-0 z-200 flex flex-col items-center justify-center bg-page text-fg will-change-transform"
        style={{ visibility: "hidden", pointerEvents: "none", transform: "scaleY(0)" }}
      >
        <div ref={bracesRef} className="flex items-center gap-[clamp(0.5rem,2.5vw,2.5rem)]">
          <span className="h-[clamp(4.5rem,15vw,11rem)] text-brand">
            <LeftBrace strokeWidth={3} />
          </span>
          <span className="relative inline-block text-[clamp(2.25rem,9vw,7rem)] leading-none font-bold tracking-tight">
            <span ref={sizerRef} className="invisible block whitespace-nowrap" />
            <span ref={labelRef} className="absolute inset-0 block text-center whitespace-nowrap" />
          </span>
          <span className="h-[clamp(4.5rem,15vw,11rem)] text-brand">
            <RightBrace strokeWidth={3} />
          </span>
        </div>
        <p
          ref={statusRef}
          className="absolute bottom-10 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase"
        >
          Loading
        </p>
      </div>
      <p role="status" className="sr-only" />
    </TransitionContext.Provider>
  );
}
