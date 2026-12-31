"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Button } from "@/components/ds/Button";
import { focusRing } from "@/components/ds/styles";
import { usePageTransition } from "@/components/site/TransitionProvider";

gsap.registerPlugin(useGSAP, ScrambleTextPlugin);

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "All works", href: "/works" },
];

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#abcdefghijklmnopqrstuvwxyz";

const linkClass = `flex h-10 items-center rounded-full px-3.5 text-[13px] font-medium text-muted transition-colors hover:bg-fg/10 hover:text-fg ${focusRing}`;

/** Floating site navigation, shown on every page except the /design preview. */
export default function SiteNav() {
  const pathname = usePathname();
  const { onLinkClick } = usePageTransition();
  const [open, setOpen] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const logoNameRef = useRef<HTMLSpanElement>(null);
  const logoTldRef = useRef<HTMLSpanElement>(null);

  // On the home page the nav waits for the hero intro (see HeroSection).
  useEffect(() => {
    const onStart = () => setIntroDone(false);
    const onDone = () => setIntroDone(true);
    // Safety net so the nav can never stay hidden.
    const fallback = window.setTimeout(onDone, 9000);
    window.addEventListener("intro:start", onStart);
    window.addEventListener("intro:done", onDone);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("intro:start", onStart);
      window.removeEventListener("intro:done", onDone);
    };
  }, [pathname]);

  // Close the mobile menu when the window grows to the desktop layout.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => query.matches && setOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Close the menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onDesign = pathname.startsWith("/design");
  const visible = !onDesign && (pathname !== "/" || introDone);

  // Reveal: pill expands from its centre, items rise in, logo text scrambles in.
  useGSAP(
    () => {
      const header = headerRef.current;
      const nav = navRef.current;
      if (!header || !nav) return;

      if (!visible) {
        gsap.set(header, { autoAlpha: 0 });
        return;
      }

      const items = gsap.utils.toArray<HTMLElement>("[data-nav-item]", header);
      const name = logoNameRef.current;
      const tld = logoTldRef.current;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(header, { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(header, { autoAlpha: 1 });
        gsap.set(items, { autoAlpha: 0, y: 10 });
        if (name) name.textContent = "";
        if (tld) tld.textContent = "";

        const tl = gsap.timeline();
        tl.fromTo(
          nav,
          { clipPath: "inset(0% 50% 0% 50% round 32px)" },
          { clipPath: "inset(0% 0% 0% 0% round 32px)", duration: 1, ease: "expo.out" },
        )
          .to(items, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.07 }, 0.35)
          .to(
            name,
            { duration: 0.9, scrambleText: { text: "srikar", chars: SCRAMBLE_CHARS, speed: 0.6, revealDelay: 0.15 } },
            0.35,
          )
          .to(
            tld,
            { duration: 0.8, scrambleText: { text: ".dev", chars: SCRAMBLE_CHARS, speed: 0.6, revealDelay: 0.3 } },
            0.5,
          )
          .set(nav, { clearProps: "clipPath" });

        return () => {
          tl.kill();
          if (name) name.textContent = "srikar";
          if (tld) tld.textContent = ".dev";
        };
      });

      return () => mm.revert();
    },
    { scope: headerRef, dependencies: [visible] },
  );

  if (onDesign) return null;

  return (
    <header ref={headerRef} inert={!visible} className="invisible fixed inset-x-3 top-3 z-50 mx-auto max-w-2xl">
      <nav
        ref={navRef}
        aria-label="Main"
        className="flex h-14 items-center justify-between gap-3 rounded-full border border-fg/15 bg-card/90 pr-2 pl-5 backdrop-blur-md"
      >
        <Link
          href="/"
          data-nav-item
          aria-label="srikar.dev home"
          onClick={onLinkClick("/", "Home")}
          className={`flex h-10 items-center text-base font-bold text-fg ${focusRing}`}
        >
          {/* Sizer reserves the final width so the scramble never shifts the pill. */}
          <span className="relative inline-block" aria-hidden="true">
            <span className="invisible">
              srikar<span>.dev</span>
            </span>
            <span className="absolute inset-0 whitespace-nowrap">
              <span ref={logoNameRef}>srikar</span>
              <span ref={logoTldRef} className="text-pop">
                .dev
              </span>
            </span>
          </span>
        </Link>

        <div className="hidden gap-1 md:flex">
          {LINKS.map(({ label, href }) => (
            <Link key={label} href={href} data-nav-item onClick={onLinkClick(href, label)} className={linkClass}>
              {label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span data-nav-item className="hidden min-[420px]:inline-flex">
            <Button size="md" className="h-10! px-5! text-[13px]!" href="/contact" onLinkClick={onLinkClick("/contact", "Contact")}>
              Let&rsquo;s talk
            </Button>
          </span>
          <button
            type="button"
            data-nav-item
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className={`flex size-10 cursor-pointer items-center justify-center rounded-full text-fg hover:bg-fg/10 md:hidden ${focusRing}`}
          >
            {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="mt-2 flex flex-col rounded-3xl border border-fg/15 bg-card p-2 md:hidden">
          {[...LINKS, { label: "Contact", href: "/contact" }].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={(event) => {
                setOpen(false);
                onLinkClick(href, label)(event);
              }}
              className={`${linkClass} h-14 text-base`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
