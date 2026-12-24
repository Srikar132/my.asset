'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import LeftBrace from './LeftBrace';
import RightBrace from './RightBrace';
import { DrawSVGPlugin  , TextPlugin , ScrollTrigger} from 'gsap/all';
import { useLenis } from '@/providers/ScrollSmoothProvider';
// import { enable } from "fuejs"
// Register TextPlugin

gsap.registerPlugin(TextPlugin , ScrollTrigger , DrawSVGPlugin);

export default function HeroSection() {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);
  const loadingBoxRef = useRef<HTMLDivElement>(null);
//   const nameRef = useRef<HTMLHeadingElement>(null);
  const renderingTextRef = useRef<HTMLHeadingElement>(null);
  const descriptionLinesRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
 
  // Refs for the SVG paths so DrawSVGPlugin can animate them
  const leftBracePathRef = useRef<SVGPathElement>(null);
  const rightBracePathRef = useRef<SVGPathElement>(null);
 
  // Ref for the shimmer overlay element
 
  useGSAP(() => {
    const tl = gsap.timeline();

    // The site nav stays hidden until the intro is done.
    window.dispatchEvent(new Event('intro:start'));

    lenisRef.current?.stop();

    // Hide braces initially
    gsap.set([leftBracePathRef.current, rightBracePathRef.current], {
      visibility: "visible",
    });

    // ── STEP 0: Hide braces at start so DrawSVG can reveal them ──────────────
    gsap.set([leftBracePathRef.current, rightBracePathRef.current], {
      drawSVG: "0%",
    });
 
    // ── STEP 1: Box fades / scales in ────────────────────────────────────────
    tl.fromTo(
      loadingBoxRef.current,
      { opacity: 0, scale: 0.72 },
      { opacity: 1, scale: 0.6, duration: 0.6, ease: 'power3.out' }
    );
 
    // ── STEP 2: Braces draw themselves open simultaneously ───────────────────
    //    Left draws top→bottom, right draws bottom→top — feels like two hands
    //    opening outward
    tl.to(
      leftBracePathRef.current,
      { drawSVG: "0% 100%", duration: 0.9, ease: 'power2.inOut' },
      '-=0.1'
    );
    tl.to(
      rightBracePathRef.current,
      { drawSVG: "100% 0%", duration: 0.9, ease: 'power2.inOut' },
      '<' // same time as left brace
    );


    // ── STEP 3: "Rendering.." text fades up into view ────────────────────────

 
    // ── STEP 4: Brief loading pause ──────────────────────────────────────────
    tl.to({}, { duration: 0.9 });
 
    // ── STEP 5: Box moves up to final position ───────────────────────────────
    tl.to(loadingBoxRef.current, {
      y: -90,
      scale: 1.2,
      duration: 1.2,
      ease: 'circ.out',
    });
 
    // ── STEP 6: "Rendering.." → "Hello!" text swap + shrink ──────────────────
    // tl.to(
    //   renderingTextRef.current,
    //   { , duration: 0.5, ease: 'power2.inOut' },
    //   '-=1.0'
    // );
    tl.to(
      renderingTextRef.current,
      {
        fontSize: '0.8rem',
        duration: 0.6,
        text: { value: 'Hello!', delimiter: '' },
        ease: 'power2.inOut',
        y : 0
      },
      '-=1.1'
    );

 
    // ── STEP 7: Description lines stagger in ─────────────────────────────────
    tl.fromTo(
      descriptionLinesRef.current?.children || [],
      { opacity: 0, y: 10 },
      {
        opacity: 0.8,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.12,
      },
      '-=0.3'
    );
 

 
    // ── STEP 9: Name wipes in via clip-path ───────────────────────────────────
    // tl.fromTo(
    //   nameRef.current,
    //   { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
    //   {
    //     clipPath: 'inset(0 0% 0 0)',
    //     opacity: 1,
    //     duration: 0.7,
    //     ease: 'power2.out',
    //   },
    //   '-=0.2'
    // );
 
    // ── Scroll hint: appears once the intro is done, hides as soon as the page moves ──
    const hint = scrollHintRef.current;
    let hintActive = false;
    const updateHint = () => {
      if (!hintActive) return;
      gsap.to(hint, { autoAlpha: window.scrollY > 40 ? 0 : 1, duration: 0.3, overwrite: true });
    };
    tl.add(() => {
      hintActive = true;
      updateHint();
    }, '-=0.2');
    window.addEventListener('scroll', updateHint, { passive: true });

    // ── STEP 10: intro finished → hand scrolling back, show the nav ───────────
    tl.add(() => {
      lenisRef.current?.start();
      window.dispatchEvent(new Event('intro:done'));
    }, '-=0.4');

    // Reduced motion: jump to the finished intro. Deferred one tick so the nav is already
    // listening for `intro:done`.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.delayedCall(0.1, () => tl.progress(1));
    }

    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);   

    return () => {
      window.removeEventListener('scroll', updateHint);
      tl.kill();
      lenisRef.current?.start();
      history.scrollRestoration = 'auto';
      window.scrollTo(0, 0);
    };
  }, []);
 
  return (
    <div className="relative h-svh overflow-hidden">
 
      {/* HERO CONTENT */}
      <div className="flex flex-col items-center justify-center h-svh common-padding">
 
        {/* LOADING BOX */}
        <div ref={loadingBoxRef} className="relative scale-[0.6]">
 
          <div className="backdrop-blur-md h-50 max-w-lg rounded-2xl shadow-2xl flex items-center overflow-hidden">
 
            {/* LEFT BRACE */}
            <LeftBrace visibility="hidden" pathRef={leftBracePathRef} strokeWidth={3} />

            {/* CONTENT */}
            <div className="space-y-2 relative max-w-[150px] text-lg flex-1 py-3 h-full flex flex-col justify-center items-center text-center">
              <h1
                ref={renderingTextRef}
                className="tracking-wide text-xl translate-y-12"
              >
                Rendering..
              </h1>
 
              <div
                ref={descriptionLinesRef}
                className="text-white/70 font-thin  sm:px-4 space-y-1 text-[0.7rem] tracking-wide "
              >
                <p className="opacity-0 whitespace-nowrap">Hello I&apos;m Srikar</p>
                <p className="opacity-0 whitespace-nowrap">I&apos;m a full-stack developer &</p>
                <p className="opacity-0 whitespace-nowrap">a freelancer</p>
                <p className="opacity-0 whitespace-nowrap">Welcome to my portfolio!</p>
              </div>
            </div>
 
            {/* RIGHT BRACE */}
            <RightBrace visibility="hidden" pathRef={rightBracePathRef} strokeWidth={3} />

          </div>
        </div>
 
        {/* NAME — below the box, revealed with clip-path wipe */}
      </div>

      {/* SCROLL HINT */}
      <div
        ref={scrollHintRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 opacity-0"
      >
        <span className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-fg/25">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scroll-hint bg-fg motion-reduce:animate-none" />
        </span>
      </div>
    </div>
  );
}
 