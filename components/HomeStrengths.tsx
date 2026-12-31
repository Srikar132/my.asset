"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers, PenTool, Workflow } from "lucide-react";

import { playOnReach } from "@/lib/playOnReach";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ROWS = [
  { icon: PenTool, title: "UI design", text: "Interfaces with a point of view: clear hierarchy, warm color, generous shape." },
  { icon: Workflow, title: "System design", text: "Clear boundaries between services, async work kept off the UI, decisions written down." },
  { icon: Layers, title: "Full stack", text: "Web, mobile and backend, from first screen to deployed API." },
];

/**
 * Continues the About statement as an editorial list instead of cards:
 * thin rules, big type, and an accent fill that rises through a row on hover.
 */
export default function HomeStrengths() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      const rules = gsap.utils.toArray<HTMLElement>("[data-rule]", section);
      const rows = gsap.utils.toArray<HTMLElement>("[data-row]", section);
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(rules, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(rows, { autoAlpha: 0, y: 24 });
        const reveal = gsap
          .timeline()
          .to(rules, { scaleX: 1, duration: 1, ease: "expo.out", stagger: 0.12 })
          .to(rows, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.12 }, 0.1);
        playOnReach(reveal, section, "top 75%");
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <section id="strengths" ref={sectionRef} className="w-full px-4 pb-24 sm:px-8 lg:px-12 lg:pb-32">
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">What I bring</p>

        <ul>
          {ROWS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative">
              <span data-rule aria-hidden="true" className="block h-px w-full bg-fg/20" />
              <div
                data-row
                className="group relative isolate flex flex-col gap-3 overflow-hidden px-4 py-8 transition-colors duration-500 sm:flex-row sm:items-center sm:gap-10 sm:px-8 sm:py-10 hover:text-on-brand"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-y-100 motion-reduce:transition-none"
                />
                <span className="w-10 shrink-0 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted group-hover:text-on-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="flex-1 text-4xl font-bold tracking-tight normal-case sm:text-6xl lg:text-7xl">{title}</h3>
                <p className="max-w-sm text-base leading-relaxed text-muted normal-case group-hover:text-on-brand/80 sm:text-lg">{text}</p>
                <Icon aria-hidden="true" className="hidden size-8 shrink-0 sm:block" strokeWidth={1.5} />
                <ArrowUpRight aria-hidden="true" className="absolute top-8 right-4 size-6 sm:hidden" />
              </div>
            </li>
          ))}
          <li aria-hidden="true">
            <span data-rule className="block h-px w-full bg-fg/20" />
          </li>
        </ul>
      </div>
    </section>
  );
}
