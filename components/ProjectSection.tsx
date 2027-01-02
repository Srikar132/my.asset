'use client';

import { Project } from '@/data/projects';
import { gsap } from 'gsap/all';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import React, { forwardRef, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

// ─────────────────────────────────────────────────────────────────────────────
// Stack math
// fromFront=0 → front card  (no offset, full scale)
// fromFront=1 → one behind  (shifted up PEEK_Y px, slightly smaller)
// fromFront=2 → two behind  (shifted up 2*PEEK_Y px, smaller still)
// Cards render with position:absolute inset-0 inside a container that has
// extra paddingTop = (count-1)*PEEK_Y so the peeking tops are not clipped.
// ─────────────────────────────────────────────────────────────────────────────

const PEEK_Y = 18;   // px each layer peeks above the one in front
const SCALE_DEC = 0.05; // scale reduction per layer

function stackTransform(fromFront: number) {
  return `translateY(${fromFront * -PEEK_Y}px) scale(${1 - fromFront * SCALE_DEC})`;
}

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

type ProjectSectionProps = {
  style: React.CSSProperties;
  project: Project;
  index: number;
  total: number;
};

// ─────────────────────────────────────────────────────────────────────────────
// BackgroundLayer
// ─────────────────────────────────────────────────────────────────────────────

function BackgroundLayer({ src }: { src?: string }) {
  return (
    <>
      {/* TODO: perf — replace runtime blur-xl with Next/Image placeholder="blur" + blurDataURL */}
      <div
        className="absolute inset-0 blur-xl"
        style={{
          backgroundImage: `url(${src})`,
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          transform: 'translateZ(0)',
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CategoryStrip
// ─────────────────────────────────────────────────────────────────────────────

type CategoryStripProps = {
  stripRef?: React.RefObject<HTMLDivElement | null>;
  category?: string;
  techStack?: string[];
  className?: string;
};

function CategoryStrip({ stripRef, category, techStack, className = '' }: CategoryStripProps) {
  return (
    <div ref={stripRef} className={`opacity-0 space-y-2 ${className}`}>
      <p
        className="text-pop text-[10px] font-bold tracking-[0.2em] uppercase"
        style={{ fontFamily: 'ui-monospace, monospace' }}
      >
        {category ?? 'Web Application'}
      </p>
      <div className="h-px bg-white/10 w-full" />
      <div className="flex flex-wrap gap-x-3 gap-y-1 items-center">
        {(techStack ?? []).map((tech, i) => (
          <React.Fragment key={tech}>
            <span
              className="text-white/60 text-[0.65rem] uppercase tracking-widest"
              style={{ fontFamily: 'ui-monospace, monospace' }}
            >
              {tech}
            </span>
            {i < (techStack ?? []).length - 1 && (
              <span className="text-white/25 text-xs">•</span>
            )}
          </React.Fragment>
        ))}
      </div>
      <div className="h-px bg-white/10 w-full" />
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ProjectLinks
// ─────────────────────────────────────────────────────────────────────────────

function ProjectLinks({
  urls,
  type,
}: {
  urls?: { live?: string; github?: string };
  type: 'app' | 'website';
}) {
  const hasLive = !!urls?.live;
  // Not deployed → point the CTA at GitHub instead of a dead live link
  const primaryHref = hasLive ? urls!.live! : urls?.github || '#';
  const primaryLabel = hasLive ? `Visit ${type === 'app' ? 'App' : 'Site'}` : 'Visit GitHub';

  return (
    <div className="inline-flex gap-5">
      <Link
        href={primaryHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 group opacity-0"
      >
        <span className="text-white/40 text-lg font-light">(</span>
        <span className="text-white uppercase tracking-[0.18em] text-xs font-semibold underline decoration-transparent underline-offset-4 group-hover:decoration-brand transition-colors duration-300">
          {primaryLabel}
        </span>
        <span className="text-white/60 text-sm group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200 inline-block">
          ↗
        </span>
        <span className="text-white/40 text-lg font-light">)</span>
      </Link>

      {/* Separate GitHub icon only when the primary CTA is the live site */}
      {hasLive && urls?.github && (
        <Link
          href={urls.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 group opacity-0 rounded-full"
        >
          <Image src="/github.svg" alt="GitHub logo" width={20} height={16} className="invert" />
        </Link>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AppFrame — one iPhone-mock card
// ─────────────────────────────────────────────────────────────────────────────

type CardProps = {
  src: string;
  title: string;
  cardIndex: number;
  fromFront: number;
  liveUrl?: string;
  isDesktop: boolean;
  sectionIndex: number;
};

function AppFrame({ src, title, cardIndex, fromFront, isDesktop, sectionIndex }: CardProps) {
  return (
    <div
      className={[
        'absolute inset-0 overflow-hidden shadow-2xl border-2 border-white/10',
        isDesktop ? 'rounded-[2.2rem]' : 'rounded-[1.2rem]',
      ].join(' ')}
      style={{
        transform: stackTransform(fromFront),
        transformOrigin: 'bottom center',
        zIndex: cardIndex + 1,
        background: '#111',
      }}
    >
      {/* Notch */}
      <div
        className={`absolute top-0 left-1/2 -translate-x-1/2 z-10 bg-black ${isDesktop ? 'w-[60px] h-2 rounded-b-xl' : 'w-[36px] h-1.5 rounded-b-lg'
          }`}
      />
      {/* Volume buttons */}
      <div className={`absolute rounded-full bg-white/20 ${isDesktop ? '-left-2 top-[80px] w-1 h-7' : '-left-1.5 top-14 w-[2px] h-5'}`} />
      <div className={`absolute rounded-full bg-white/20 ${isDesktop ? '-left-2 top-[120px] w-1 h-7' : '-left-1.5 top-20 w-[2px] h-5'}`} />
      {/* Power button */}
      <div className={`absolute rounded-full bg-white/20 ${isDesktop ? '-right-2 top-[100px] w-1 h-10' : '-right-1.5 top-16 w-[2px] h-6'}`} />
      {/* Screen */}
      <div className="relative w-full h-full bg-black">
        <Image
          src={src}
          alt={`${title} screenshot ${cardIndex + 1}`}
          fill
          className="object-cover object-top"
          sizes={isDesktop ? '200px' : '28vw'}
          priority={sectionIndex === 0 && cardIndex === 0}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// WebFrame — one browser-chrome card
// ─────────────────────────────────────────────────────────────────────────────

function WebFrame({ src, title, cardIndex, fromFront, isDesktop, sectionIndex }: CardProps) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden shadow-2xl ${isDesktop ? 'rounded-2xl' : 'rounded-lg'}`}
      style={{
        transform: stackTransform(fromFront),
        transformOrigin: 'bottom center',
        zIndex: cardIndex + 1,
      }}
    >
      <div className={`relative w-full bg-white h-full`}>
        <Image
          src={src}
          alt={`${title} screenshot ${cardIndex + 1}`}
          fill
          className="object-cover object-top"
          sizes={isDesktop ? '480px' : '80vw'}
          priority={sectionIndex === 0 && cardIndex === 0}
        />
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ImageStack
// The container's height = card height + (count-1)*PEEK_Y so the tops of
// cards peeking behind are never clipped. The cards are pinned to the bottom
// of the container via transformOrigin:bottom center.
// ─────────────────────────────────────────────────────────────────────────────
type ImageStackProps = {
  stackRef: React.RefObject<HTMLDivElement | null>;
  images: string[];
  title: string;
  liveUrl?: string;
  type: 'app' | 'website';
  isDesktop: boolean;
  sectionIndex: number;
};

function ImageStack({ stackRef, images, title, liveUrl, type, isDesktop, sectionIndex }: ImageStackProps) {
  const sliced = (images ?? []).slice(0, 3);
  const count = sliced.length;

  const cardW = isDesktop
    ? (type === 'app' ? 200 : 480)
    : (type === 'app'
      ? 'clamp(112px, min(30vw, 20svh), 172px)'
      : 'min(300px, 100%)');
  const cardH = isDesktop
    ? (type === 'app' ? 400 : 270)
    : (type === 'app'
      ? 'clamp(180px, min(54vw, 34svh), 280px)'
      : 'clamp(140px, 42vw, 190px)');

  const peekRoom = (count - 1) * PEEK_Y;
  const containerH = typeof cardH === 'number'
    ? cardH + peekRoom
    : `calc(${cardH} + ${peekRoom}px)`;
  const containerW = type === 'app' || isDesktop ? cardW : 'min(300px, 100%)';
  const containerStyle: React.CSSProperties = { height: containerH, width: containerW };

  return (
    <div
      ref={stackRef}
      className={`relative mx-auto opacity-0 ${isDesktop ? 'hidden lg:block' : 'lg:hidden'}`}
      style={containerStyle}
    >
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: cardH }}
      >
        {sliced.map((src, i, arr) => {
          const fromFront = arr.length - 1 - i;
          const shared: CardProps = { src, title, cardIndex: i, fromFront, liveUrl, isDesktop, sectionIndex };
          return type === 'app'
            ? <AppFrame key={i} {...shared} />
            : <WebFrame key={i} {...shared} />;
        })}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GSAP cycler
// The front card slips off toward the bottom-left and fades while the rest step
// forward, then it re-enters at the back (rises in from below). Transforms only,
// no Flip state reads, so each step is one cheap timeline. It runs only while the
// stack is on screen and the tab is visible.
// ─────────────────────────────────────────────────────────────────────────────

function slot(position: number, total: number) {
  return { y: -position * PEEK_Y, scale: 1 - position * SCALE_DEC, zIndex: total - position };
}

function buildCycler(stackEl: HTMLDivElement, interval: number, initialDelay: number): () => void {
  const inner = stackEl.firstElementChild as HTMLDivElement | null;
  if (!inner) return () => {};

  // order[0] is the front card; DOM order is left alone.
  const order = Array.from(inner.children) as HTMLElement[];
  const total = order.length;
  if (total < 2) return () => {};

  order.forEach((card, p) =>
    gsap.set(card, { ...slot(p, total), transformOrigin: 'bottom center', force3D: true }),
  );

  let call: gsap.core.Tween | null = null;
  let tl: gsap.core.Timeline | null = null;
  let running = false;

  const step = () => {
    const front = order.shift()!;
    order.push(front);

    tl = gsap.timeline({ onComplete: schedule });
    // Front card leaves.
    tl.to(front, { xPercent: -8, yPercent: 6, opacity: 0, transformOrigin: 'bottom left', duration: 0.3, ease: 'expo.out' }, 0);
    // Everyone else steps forward one slot.
    order.slice(0, -1).forEach((card, p) => {
      tl!.to(card, { ...slot(p, total), duration: 0.6, ease: 'sine.inOut' }, 0);
    });
    // Leaving card re-enters at the back.
    tl.set(front, { ...slot(total - 1, total), xPercent: 0, yPercent: 0, transformOrigin: 'bottom center' }, 0.3);
    tl.fromTo(front, { yPercent: 20, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out' }, 0.3);
  };

  const schedule = () => {
    call?.kill();
    if (running) call = gsap.delayedCall(interval / 1000, step);
  };

  const start = () => {
    if (running) return;
    running = true;
    call?.kill();
    call = gsap.delayedCall(initialDelay / 1000, step);
  };
  const stop = () => {
    running = false;
    call?.kill();
  };

  let inView = false;
  const sync = () => (inView && !document.hidden ? start() : stop());
  const st = ScrollTrigger.create({
    trigger: stackEl,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      inView = self.isActive;
      sync();
    },
  });
  document.addEventListener('visibilitychange', sync);

  return () => {
    stop();
    tl?.kill();
    st.kill();
    document.removeEventListener('visibilitychange', sync);
  };
}


// ─────────────────────────────────────────────────────────────────────────────
// ProjectSection (main export)
// ─────────────────────────────────────────────────────────────────────────────

const ProjectSection = forwardRef<HTMLDivElement, ProjectSectionProps>(
  ({ project, style, index }, ref) => {
    const { title, description, images, urls, category, techStack } = project;

    const containerRef = useRef<HTMLDivElement>(null);
    const imageStackRef = useRef<HTMLDivElement>(null);
    const mobileImageStackRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const categoryRef = useRef<HTMLDivElement>(null);
    const mobileCategoryRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
      const section = containerRef.current;
      const stack = imageStackRef.current;
      const mobileStack = mobileImageStackRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();
      const cleanups: Array<() => void> = [];

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const catEls = [categoryRef.current, mobileCategoryRef.current].filter(Boolean);
        gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 80%', once: true } })
          .fromTo(catEls, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' })
          .fromTo(titleRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.2')
          .fromTo(descRef.current, { opacity: 0, y: 20 }, { opacity: 0.6, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
          .fromTo(linksRef.current?.querySelectorAll('a') ?? [],
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out', stagger: 0.1 },
            '-=0.2'
          );

        if (stack) {
          gsap.fromTo(stack, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 75%', once: true },
          });
          cleanups.push(buildCycler(stack, 3000, 2200));
        }

        if (mobileStack) {
          gsap.fromTo(mobileStack, { opacity: 0, y: 30 }, {
            opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
            scrollTrigger: { trigger: section, start: 'top 78%', once: true },
          });
          cleanups.push(buildCycler(mobileStack, 4000, 2500));
        }
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set([categoryRef.current, mobileCategoryRef.current, titleRef.current, descRef.current, linksRef.current?.querySelectorAll('a') ?? []], { opacity: 1, y: 0, x: 0 });
        gsap.set(stack, { opacity: 1, y: 0 });
        gsap.set(mobileStack, { opacity: 1, y: 0 });
      });

      return () => { cleanups.forEach((fn) => fn()); mm.revert(); };
    }, { scope: containerRef });

    return (
      <div
        ref={(el) => {
          if (typeof ref === 'function') ref(el);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
          (containerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
        }}
        style={style}
        className="relative w-full flex-1 rounded-3xl overflow-hidden"
      >
        <BackgroundLayer src={images?.[0]} />

        <div className="relative z-10 h-full grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 lg:py-16">

          {/* LEFT: content column */}
            <div className="flex h-full min-h-0 flex-col gap-6 sm:gap-8 lg:justify-end">

              <CategoryStrip
                stripRef={mobileCategoryRef}
                category={category}
                techStack={techStack}
                className="w-full pl-20 lg:hidden"
              />

              {/* Title, description, links */}
              <div className="space-y-3 sm:space-y-5">
                <h2
                  ref={titleRef}
                  className="text-[clamp(2rem,6vw,5rem)] font-black leading-none tracking-tight text-white opacity-0"
                >
                  {title}
                </h2>
                <p
                  ref={descRef}
                  className="text-white text-xs sm:text-sm leading-relaxed max-w-[340px] opacity-0"
                >
                  {description}
                </p>
                <div ref={linksRef}>
                  <ProjectLinks urls={urls} type={project.type} />
                </div>
              </div>

              {/* Mobile-only: image stack */}
              <div className="-mt-6 w-full lg:hidden sm:-mt-8 lg:mt-0">
                <div className="max-w-[300px] mx-auto w-full">
                  <ImageStack
                    stackRef={mobileImageStackRef}
                    images={images ?? []}
                    title={title}
                    liveUrl={urls?.live}
                    type={project.type}
                    isDesktop={false}
                    sectionIndex={index}
                  />
                </div>
              </div>
            </div>

          {/* RIGHT (desktop only): category strip top, image stack bottom */}
          <div className="hidden lg:flex w-full ml-auto flex-col justify-between items-center gap-6 min-h-0">
            <CategoryStrip
              stripRef={categoryRef}
              category={category}
              techStack={techStack}
              className="w-full"
            />
            <ImageStack
              stackRef={imageStackRef}
              images={images ?? []}
              title={title}
              liveUrl={urls?.live}
              type={project.type}
              isDesktop
              sectionIndex={index}
            />
          </div>

        </div>
      </div>
    );
  },
);

ProjectSection.displayName = 'ProjectSection';
export default ProjectSection;