"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { Check, Copy } from "lucide-react";

import LeftBrace from "@/components/LeftBrace";
import RightBrace from "@/components/RightBrace";
import { focusRing } from "@/components/ds/styles";
import { usePageTransition } from "@/components/site/TransitionProvider";
import { EMAIL } from "@/components/Footer";
import { playOnReach } from "@/lib/playOnReach";

gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);

const brace =
  "flex h-[1.35em] shrink-0 text-brand transition-transform duration-500 ease-out motion-reduce:transition-none";

/**
 * Closing call to action on the home page. Bookends the hero: the same braces draw
 * themselves and open up around one giant "Let's talk" link.
 */
export default function HomeContact() {
  const ref = useRef<HTMLElement>(null);
  const leftPath = useRef<SVGPathElement>(null);
  const rightPath = useRef<SVGPathElement>(null);
  const [copied, setCopied] = useState(false);
  const { onLinkClick } = usePageTransition();

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(section);
        const reveal = gsap
          .timeline()
          .fromTo(
            [leftPath.current, rightPath.current],
            { drawSVG: "50% 50%" },
            { drawSVG: "0% 100%", duration: 0.8, ease: "power2.inOut" },
          )
          // Braces start pinched at the middle, then part to uncover the words.
          .fromTo(q("[data-brace='left']"), { xPercent: 450 }, { xPercent: 0, duration: 1, ease: "expo.inOut" }, 0.5)
          .fromTo(q("[data-brace='right']"), { xPercent: -450 }, { xPercent: 0, duration: 1, ease: "expo.inOut" }, 0.5)
          .fromTo(
            q("[data-words]"),
            { clipPath: "inset(0% 50% 0% 50%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "expo.inOut" },
            0.5,
          )
          .fromTo(q("[data-rise]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, 1.1);
        playOnReach(reveal, section, "top 65%");
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="flex min-h-[80svh] w-full flex-col items-center justify-center gap-10 overflow-hidden px-4 py-28 text-center sm:gap-14 sm:px-8 lg:px-12"
    >
      <h2 data-rise className="max-w-xl text-2xl font-medium text-balance text-muted normal-case sm:text-3xl">
        Have something to build?
      </h2>

      <Link
        href="/contact"
        onClick={onLinkClick("/contact", "Contact")}
        className={`group flex max-w-full items-center justify-center gap-[0.12em] rounded-[28px] text-[clamp(3rem,13.5vw,11rem)] leading-none font-bold tracking-tighter text-fg normal-case ${focusRing}`}
      >
        <span data-brace="left" aria-hidden="true" className="flex">
          <span className={`${brace} group-hover:-translate-x-[0.1em] group-focus-visible:-translate-x-[0.1em]`}>
            <LeftBrace pathRef={leftPath} strokeWidth={3} />
          </span>
        </span>
        <span data-words className="pb-[0.08em] whitespace-nowrap underline decoration-transparent decoration-[0.04em] underline-offset-[0.12em] transition-colors duration-300 group-hover:decoration-brand group-focus-visible:decoration-brand">
          Let&rsquo;s talk
        </span>
        <span data-brace="right" aria-hidden="true" className="flex">
          <span className={`${brace} group-hover:translate-x-[0.1em] group-focus-visible:translate-x-[0.1em]`}>
            <RightBrace pathRef={rightPath} strokeWidth={3} />
          </span>
        </span>
      </Link>

      <div data-rise className="flex flex-col items-center gap-3">
        <p className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">
          Or write to me directly
        </p>
        <button
          type="button"
          onClick={copyEmail}
          className={`inline-flex min-h-12 max-w-full cursor-pointer items-center gap-3 rounded-full border border-fg/20 px-5 text-sm font-medium break-all text-fg normal-case transition-colors hover:border-brand sm:text-base ${focusRing}`}
        >
          {EMAIL}
          {copied ? (
            <Check aria-hidden="true" className="size-4 shrink-0 text-pop" />
          ) : (
            <Copy aria-hidden="true" className="size-4 shrink-0 text-muted" />
          )}
        </button>
        <span role="status" className="sr-only">
          {copied ? "Email copied" : ""}
        </span>
      </div>
    </section>
  );
}
