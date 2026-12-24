"use client";

import React, { useEffect, useRef } from 'react'
import Matter from 'matter-js';
import { useGSAP } from '@gsap/react';
import { CapabilityItem, EmojiItem, TABS, TagItem } from '@/data/capabilities';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger);

const MyCapabilities = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = React.useState(0);
  const isTransitioning = useRef(false); // block rapid tab clicks during animation

  // Physics refs — persist across renders without causing re-renders
  const engineRef = useRef<Matter.Engine | null>(null);
  const domMapRef = useRef<Map<number, { el: HTMLDivElement; hw: number; hh: number }>>(new Map());
  const spawnTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const hasSpawned = useRef(false); // only spawn on first scroll-enter

  // Function refs — so ScrollTrigger + tab clicks always have fresh closures
  const spawnFnRef = useRef<((items: CapabilityItem[]) => void) | null>(null);
  const clearFnRef = useRef<((onDone: () => void) => void) | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let W = stage.offsetWidth;
    let H = stage.offsetHeight;
    const WALL = 80;

    // Engine — physics math only, no canvas, no runner
    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.4 },
      positionIterations: 6,
      velocityIterations: 4,
    });
    engineRef.current = engine;
    const domMap = domMapRef.current;



    // Static walls
    const makeFloor = () => Matter.Bodies.rectangle(W / 2, H + WALL / 2, W + 200, WALL, {
      isStatic: true, friction: 1, label: 'floor',
    });
    const makeWallL = () => Matter.Bodies.rectangle(-WALL / 2, H / 2, WALL, H * 3, {
      isStatic: true, label: 'wall-left',
    });
    const makeWallR = () => Matter.Bodies.rectangle(W + WALL / 2, H / 2, WALL, H * 3, {
      isStatic: true, label: 'wall-right',
    });
    let floor = makeFloor();
    let wallL = makeWallL();
    let wallR = makeWallR();
    Matter.Composite.add(engine.world, [floor, wallL, wallR]);



    // ── GSAP ticker drives physics — one shared RAF loop ──────────────────
    let isPaused = false;

    const tick = (_time: number, delta: number) => {
      if (isPaused) return;
      Matter.Engine.update(engine, Math.min(delta, 33));

      const bodies = Matter.Composite.allBodies(engine.world);
      for (const body of bodies) {
        if (body.isStatic) continue;
        const entry = domMapRef.current.get(body.id);
        if (!entry) continue;
        const { el, hw, hh } = entry;
        const { x, y } = body.position;
        el.style.transform = `translate(${x - hw}px,${y - hh}px) rotate(${body.angle}rad)`;
      }
    };

    gsap.ticker.add(tick);


    // ── Spawn function ────────────────────────────────────────────────────
    const spawnBodies = (items: CapabilityItem[]) => {
      const stg = stageRef.current;
      const eng = engineRef.current;
      if (!stg || !eng) return;

      const stgW = stg.offsetWidth;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      items.forEach((item, i) => {
        const add = () => {
          if (!engineRef.current) return;

          if (item.kind === 'tag') {
            const tag = item.data as TagItem;
            // Pills scale with the stage: smaller on phones, bigger on desktop where there is room.
            const s = stgW < 640 ? 0.8 : stgW < 1024 ? 1.1 : stgW < 1440 ? 1.5 : 1.75;
            const pW = Math.min(stgW - 24, Math.max(110 * s, (tag.label.length * 11.5 + 52) * s));
            const pH = 52 * s;
            const fontPx = 15 * s;

            const body = Matter.Bodies.rectangle(
              pW / 2 + 8 + Math.random() * Math.max(1, stgW - pW - 16),
              -50 - Math.random() * 100,
              pW, pH,
              {
                chamfer: { radius: pH / 2 },
                restitution: 0.3,
                friction: 0.8,
                frictionAir: 0.015,
                density: 0.002,
                label: 'pill',
              }
            );
            if (Math.random() > 0.6 || tag.rotated) {
              Matter.Body.setAngle(body, (Math.random() - 0.5) * 1.0);
            }
            Matter.Body.setVelocity(body, {
              x: (Math.random() - 0.5) * 3,
              y: Math.random() * 1.5,
            });

            const el = document.createElement('div');
            el.style.cssText = `
              position:absolute; left:0; top:0;
              width:${pW}px; height:${pH}px;
              border-radius:${pH / 2}px;
              background:${tag.color};
              color:${tag.textColor ?? '#fff'};
              display:flex; align-items:center; justify-content:center;
              font-family:inherit;
              font-size:${fontPx}px; font-weight:600; text-transform:none; letter-spacing:-0.01em;
              white-space:nowrap;
              pointer-events:none; user-select:none;
              will-change:transform;
              backface-visibility:hidden;
              -webkit-font-smoothing:antialiased;
              opacity:0;
            `;
            el.textContent = tag.label;
            stg.appendChild(el);
            gsap.to(el, { opacity: 1, duration: 0.4, ease: 'power1.out' });

            domMapRef.current.set(body.id, { el, hw: pW / 2, hh: pH / 2 });
            Matter.Composite.add(eng.world, body);

          } else {
            const emoji = item.data as EmojiItem;
            const r = 30;
            const size = r * 2;

            const body = Matter.Bodies.circle(
              80 + Math.random() * (stgW - 160),
              -30 - Math.random() * 80,
              r,
              {
                restitution: 0.4,
                friction: 0.6,
                frictionAir: 0.012,
                density: 0.002,
                label: 'emoji',
              }
            );
            Matter.Body.setVelocity(body, {
              x: (Math.random() - 0.5) * 4,
              y: Math.random() * 1.5,
            });

            const el = document.createElement('div');
            el.style.cssText = `
              position:absolute; left:0; top:0;
              width:${size}px; height:${size}px;
              border-radius:50%;
              background:${emoji.color};
              display:flex; align-items:center; justify-content:center;
              font-size:20px;
              pointer-events:none; user-select:none;
              will-change:transform;
              backface-visibility:hidden;
              opacity:0;
            `;
            el.textContent = emoji.emoji;
            stg.appendChild(el);
            gsap.to(el, { opacity: 1, duration: 0.4, ease: 'power1.out' });

            domMapRef.current.set(body.id, { el, hw: r, hh: r });
            Matter.Composite.add(eng.world, body);
          }
        };

        if (reduce) add();
        else spawnTimers.current.push(setTimeout(add, i * 110));
      });

      // Reduced motion: run the fall ahead of time so pills appear already at rest.
      if (reduce) {
        for (let step = 0; step < 400; step++) Matter.Engine.update(eng, 16);
      }
    };


    const clearBodies = (onDone: () => void) => {
      const eng = engineRef.current;
      if (!eng) { onDone(); return; }

      if (domMap.size === 0) { onDone(); return; }

      // Clear pending spawn timers first
      spawnTimers.current.forEach(clearTimeout);
      spawnTimers.current = [];

      // Animate all existing elements: fall down + fade
      const elements: HTMLDivElement[] = [];
      domMap.forEach(({ el }) => elements.push(el));

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.to(elements, {
        y: reduce ? '+=0' : '+=120',
        opacity: 0,
        duration: reduce ? 0 : 0.35,
        ease: 'power2.in',
        stagger: { amount: reduce ? 0 : 0.15, from: 'random' },
        onComplete: () => {
          // Remove DOM elements
          elements.forEach(el => el.remove());

          // Remove physics bodies
          const bodies = Matter.Composite.allBodies(eng.world)
            .filter(b => !b.isStatic);
          bodies.forEach(b => Matter.Composite.remove(eng.world, b));

          domMap.clear();
          onDone();
        },
      });
    };



    // Store refs so ScrollTrigger + tab clicks can call them
    spawnFnRef.current = spawnBodies;
    clearFnRef.current = clearBodies;

    let dragBody: Matter.Body | null = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    const getPos = (e: PointerEvent) => {
      const stg = stageRef.current!;
      const r = stg.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onPointerDown = (e: PointerEvent) => {
      const { x, y } = getPos(e);
      const candidates = Matter.Composite.allBodies(engine.world)
        .filter(b => !b.isStatic)
        .reverse();

      for (const body of candidates) {
        if (Matter.Query.point([body], { x, y }).length > 0) {
          dragBody = body;
          dragOffsetX = x - body.position.x;
          dragOffsetY = y - body.position.y;
          Matter.Body.setVelocity(body, { x: 0, y: 0 });
          Matter.Body.setAngularVelocity(body, 0);
          break;
        }
      }
    };


    const onPointerMove = (e: PointerEvent) => {
      if (!dragBody) return;
      const { x, y } = getPos(e);
      const tx = x - dragOffsetX;
      const ty = y - dragOffsetY;
      Matter.Body.setVelocity(dragBody, {
        x: (tx - dragBody.position.x) * 0.8,
        y: (ty - dragBody.position.y) * 0.8,
      });
      Matter.Body.setPosition(dragBody, { x: tx, y: ty });
    };

    const onPointerUp = () => {
      if (!dragBody) return;
      dragBody = null;
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);


    const observer = new IntersectionObserver(
      ([entry]) => { isPaused = !entry.isIntersecting; },
      { threshold: 0.05 }
    );
    if (containerRef.current) observer.observe(containerRef.current);


    const onResize = () => {
      W = stage.offsetWidth;
      H = stage.offsetHeight;
      // Rebuild the walls for the new size (setPosition alone leaves the old width/height).
      Matter.Composite.remove(engine.world, [floor, wallL, wallR]);
      floor = makeFloor();
      wallL = makeWallL();
      wallR = makeWallR();
      Matter.Composite.add(engine.world, [floor, wallL, wallR]);
      // Pull anything that ended up outside back into the stage.
      for (const body of Matter.Composite.allBodies(engine.world)) {
        if (body.isStatic) continue;
        const entry = domMapRef.current.get(body.id);
        const hw = entry?.hw ?? 30;
        const hh = entry?.hh ?? 30;
        const x = Math.min(Math.max(body.position.x, hw), Math.max(hw, W - hw));
        const y = Math.min(body.position.y, H - hh);
        if (x !== body.position.x || y !== body.position.y) Matter.Body.setPosition(body, { x, y });
      }
    };
    window.addEventListener('resize', onResize);

    return () => {
      spawnTimers.current.forEach(clearTimeout);
      gsap.ticker.remove(tick);
      observer.disconnect();
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
      domMap.forEach(({ el }) => el.remove());
      domMap.clear();
      Matter.Composite.clear(engine.world, false);
      Matter.Engine.clear(engine);
    };
  }, []);


  useGSAP(() => {
    if (!containerRef.current) return;

    // Drop the pills when the board is actually on screen. If a page transition is covering
    // the screen (nav link / back button), wait for it to finish so the fall is visible.
    let waiting = false;
    const spawnWhenVisible = () => {
      if (hasSpawned.current || waiting) return;
      if (document.documentElement.dataset.transitioning === 'true') {
        waiting = true;
        window.addEventListener('transition:done', () => {
          waiting = false;
          window.setTimeout(spawnWhenVisible, 250);
        }, { once: true });
        return;
      }
      hasSpawned.current = true;
      spawnFnRef.current?.(TABS[0].data);
    };

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top 65%",
      end: "bottom 15%",
      onToggle: (self) => self.isActive && spawnWhenVisible(),
      onRefresh: (self) => self.isActive && spawnWhenVisible(),
    });


  }, {
    scope: containerRef
  });


  const handleTabChange = (idx: number) => {
    if (idx === activeTab) return;
    if (isTransitioning.current) return; // block during animation
    if (!hasSpawned.current) return;     // don't switch before first spawn

    isTransitioning.current = true;
    setActiveTab(idx);

    clearFnRef.current?.(() => {
      spawnFnRef.current?.(TABS[idx].data);
      isTransitioning.current = false;
    });
  };

  return (
    <section
      id='skills'
      ref={containerRef}
      className="my-capabilities common-padding relative h-svh min-h-[34rem] w-full"
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[28px] bg-panel text-on-panel">

        {/* ── Heading + tabs ── */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex flex-col items-start gap-4 p-5 sm:gap-5 sm:p-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <p className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-on-panel/60 uppercase">Skills</p>
            <h2 className="text-2xl font-bold tracking-tight normal-case sm:text-5xl">What I work with.</h2>
          </div>

          <div role="tablist" aria-label="Skill categories" className="pointer-events-auto flex flex-wrap gap-2">
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={i === activeTab}
                onClick={() => handleTabChange(i)}
                className={`h-11 cursor-pointer rounded-full border px-4 text-sm sm:px-5 font-semibold normal-case transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-on-panel ${
                  i === activeTab
                    ? 'border-on-panel bg-on-panel text-panel'
                    : 'border-on-panel/25 text-on-panel hover:border-on-panel/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Physics stage ──
              Matter body <div>s are appended here.
              position:relative is required for absolute children. ── */}
        <div
          ref={stageRef}
          className="absolute inset-0 touch-pan-y overflow-hidden"
        />

        <p className="pointer-events-none absolute bottom-5 left-6 font-(family-name:--font-mono) text-[11px] tracking-[0.18em] text-on-panel/50 uppercase sm:left-10">
          Drag them around
        </p>
      </div>
    </section>
  )
}

export default MyCapabilities