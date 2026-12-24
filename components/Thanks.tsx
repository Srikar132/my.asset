'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Button } from '@/components/ds/primitives';
import { cheer } from '@/lib/cheer';

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

/** Shown in place of the contact form after a message is sent. */
export default function Thanks({ name, onAgain }: { name: string; onAgain: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // The form just disappeared: move focus here so keyboard and screen reader users follow.
    headingRef.current?.focus();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return cheer();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline()
          .from('[data-disc]', { scale: 0, transformOrigin: 'center', duration: 0.5, ease: 'back.out(2)' })
          .from('[data-tick]', { drawSVG: '0%', duration: 0.45, ease: 'power2.out' }, 0.3)
          .from('[data-ring]', { drawSVG: '0%', duration: 0.7, ease: 'power2.inOut' }, 0.15)
          .from('[data-rise]', { opacity: 0, y: 14, duration: 0.5, stagger: 0.1 }, 0.55);
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="flex flex-col items-center gap-4 py-10 text-center">
      <svg aria-hidden="true" viewBox="0 0 100 100" className="size-28" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle data-ring cx="50" cy="50" r="47" className="stroke-brand" strokeWidth="2" />
        <circle data-disc cx="50" cy="50" r="36" className="fill-brand" />
        <path data-tick d="M34 51 L45 62 L67 39" className="stroke-on-brand" strokeWidth="7" />
      </svg>
      <h2
        data-rise
        ref={headingRef}
        tabIndex={-1}
        className="text-3xl font-bold tracking-tight break-words text-fg normal-case outline-none"
      >
        Thanks{name ? `, ${name}` : ''}!
      </h2>
      <p data-rise className="text-base text-muted normal-case">
        Your message is on its way. I&rsquo;ll reply soon.
      </p>
      <div data-rise>
        <Button variant="outline" size="md" onClick={onAgain}>
          Send another
        </Button>
      </div>
    </div>
  );
}
