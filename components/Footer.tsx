'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { useLenis } from '@/providers/ScrollSmoothProvider';
import { focusRing } from '@/components/ds/styles';

import { playOnReach } from '@/lib/playOnReach';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const EMAIL = 'srikarchinthala25@gmail.com';

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Srikar132' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srikar-chinthala-b99a5a2a2/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/srikar132/' },
];

const PAGES = [
  { label: 'Work', href: '/#work' },
  { label: 'All works', href: '/works' },
  { label: 'Contact', href: '/contact' },
];

const linkClass = `inline-flex min-h-8 items-center text-muted transition-colors hover:text-fg ${focusRing}`;

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const nameWrapRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const [time, setTime] = useState('--:--:--');

  // Live IST clock
  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour12: false }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Scale the name so it spans the footer's full width at any window size,
  // and crop the wrapper to the top 70% of the text.
  useEffect(() => {
    const wrap = nameWrapRef.current;
    const name = nameRef.current;
    if (!wrap || !name) return;

    const fit = () => {
      const available = wrap.clientWidth - parseFloat(getComputedStyle(wrap).paddingLeft) - parseFloat(getComputedStyle(wrap).paddingRight);
      name.style.fontSize = '100px';
      const natural = name.scrollWidth;
      if (!natural || available <= 0) return;
      const size = (100 * available) / natural;
      name.style.fontSize = `${size}px`;
      wrap.style.height = `${size * 0.9 * 0.7}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const reveal = gsap.fromTo(nameRef.current, { yPercent: 105 }, { yPercent: 0, duration: 1.1, ease: 'expo.out' });
        if (footerRef.current) playOnReach(reveal, footerRef.current, 'top 85%');
      });
      return () => mm.revert();
    },
    { scope: footerRef },
  );

  const backToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lenis) lenis.scrollTo(0, { duration: 1.4, immediate: reduce });
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative w-full overflow-hidden border-t border-fg/10">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-10 text-sm md:grid-cols-4">
          <div className="col-span-2 space-y-3 md:col-span-1">
            <p className="text-lg font-bold text-fg normal-case">
              srikar<span className="text-pop">.dev</span>
            </p>
            <p className="max-w-60 leading-relaxed text-muted normal-case">
              Full-stack developer who sweats the interface.
            </p>
          </div>

          <div className="flex flex-col items-start">
            <p className="mb-2 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">Pages</p>
            {PAGES.map(({ label, href }) => (
              <Link key={label} href={href} className={linkClass}>
                {label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col items-start">
            <p className="mb-2 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">Elsewhere</p>
            {SOCIALS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {label} ↗
              </a>
            ))}
          </div>

          <div className="flex flex-col items-start">
            <p className="mb-2 font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">Say hello</p>
            <a href={`mailto:${EMAIL}`} className={`${linkClass} break-all normal-case`}>
              {EMAIL}
            </a>
            <span className="mt-2 font-(family-name:--font-mono) text-xs tracking-[0.12em] text-muted tabular-nums">
              IST {time}
            </span>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-fg/10 py-5 text-xs text-muted">
          <span className="font-(family-name:--font-mono) tracking-[0.12em] uppercase">
            © {new Date().getFullYear()} Srikar Chinthala
          </span>
          <button
            type="button"
            onClick={backToTop}
            className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-fg/25 px-4 font-semibold text-fg transition-colors underline-offset-4 hover:border-brand hover:underline ${focusRing}`}
          >
            Back to top <ArrowUp aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      {/* Giant name: faded, all caps, and only the top 70% shows, as if rising from the page bottom. */}
      <div ref={nameWrapRef} className="overflow-hidden px-4 select-none sm:px-8 lg:px-12">
        <h2
          ref={nameRef}
          aria-hidden="true"
          className="w-max text-[13vw] leading-[0.9] font-bold tracking-[-0.02em] whitespace-nowrap text-fg/10 uppercase will-change-transform"
        >
          Srikar Dev
        </h2>
      </div>
    </footer>
  );
}
