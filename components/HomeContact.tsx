"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ds/primitives";
import { usePageTransition } from "@/components/site/TransitionProvider";
import { EMAIL } from "@/components/Footer";

import { playOnReach } from "@/lib/playOnReach";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Closing call to action on the home page. */
export default function HomeContact() {
  const ref = useRef<HTMLElement>(null);
  const { onLinkClick } = usePageTransition();

  useGSAP(
    () => {
      const section = ref.current;
      if (!section) return;
      const items = gsap.utils.toArray<HTMLElement>("[data-rise]", section);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(items, { autoAlpha: 0, y: 36 });
        const reveal = gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.1,
        });
        playOnReach(reveal, section, "top 75%");
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section id="contact" ref={ref} className="w-full px-4 py-28 sm:px-8 lg:px-12 lg:py-40">
      {/* No card: open type on the page background, so it breathes after the skills board. */}
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10">
        <p data-rise className="flex items-center gap-3 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          Open to work
        </p>

        <h2 data-rise className="max-w-5xl text-5xl leading-[1.02] font-bold tracking-tight text-balance text-fg normal-case sm:text-7xl lg:text-8xl">
          Have something to build? <span className="text-pop">Let&rsquo;s talk.</span>
        </h2>

        <div data-rise className="flex w-full flex-col gap-6 border-t border-fg/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${EMAIL}`}
            className="w-fit text-lg font-medium break-all text-fg normal-case underline decoration-fg/30 underline-offset-8 transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand sm:text-2xl"
          >
            {EMAIL}
          </a>
          <Button href="/contact" onLinkClick={onLinkClick("/contact", "Contact")}>
            Start a conversation
          </Button>
        </div>
      </div>
    </section>
  );
}
