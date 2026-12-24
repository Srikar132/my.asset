'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { Button, Eyebrow } from '@/components/ds/primitives';
import { EMAIL } from '@/components/Footer';

gsap.registerPlugin(useGSAP);

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const AVATAR = '/myimage.png';

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Srikar132' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srikar-chinthala-b99a5a2a2/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/srikar132/' },
  { label: 'Email', href: `mailto:${EMAIL}` },
];

// An underlined blank inside a sentence. field-sizing grows it with what you type.
const blank =
  'field-sizing-content min-w-[8ch] max-w-full border-0 border-b-2 border-fg/30 bg-transparent px-1 text-pop ' +
  'placeholder:font-medium placeholder:text-fg/25 focus:border-brand focus:outline-none focus-visible:outline-none';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-rise]', sectionRef.current);
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error');
      setError('The form is not set up yet. Please email me directly.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, { publicKey: PUBLIC_KEY });
      setStatus('success');
      formRef.current.reset();
    } catch (err) {
      console.error('EmailJS send failed:', err);
      setStatus('error');
      setError('Something went wrong. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative w-full px-5 pt-10 pb-24 sm:px-8 lg:px-12 lg:pt-16">
      <div className="mx-auto max-w-7xl space-y-12 lg:space-y-16">
        {/* Row 1: heading across the full width */}
        <header data-rise className="space-y-5">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="max-w-5xl text-5xl leading-[1.02] font-bold tracking-tight text-balance normal-case sm:text-7xl lg:text-8xl">
            Let&rsquo;s build something remarkable.
          </h1>
        </header>

        {/* Row 2: two columns that share the same top and bottom edges */}
        <div className="grid gap-12 border-t border-fg/15 pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:pt-14">
          {/* Left: photo fills the column, links sit on the bottom edge */}
          <div data-rise className="flex flex-col gap-6">
            <div className="relative aspect-4/3 overflow-hidden rounded-[28px] border border-fg/15 bg-card lg:aspect-auto lg:flex-1">
              <Image
                src={AVATAR}
                alt="Srikar Chinthala"
                fill
                sizes="(min-width: 1024px) 32rem, 100vw"
                draggable={false}
                className="object-cover"
              />
            </div>

            <ul className="flex flex-wrap gap-2">
              {LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center rounded-full border border-fg/25 px-5 text-sm font-semibold text-fg transition-colors hover:border-brand hover:text-pop focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand"
                  >
                    {label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: intro on top, the sentence form, send button on the bottom edge */}
          <form
            data-rise
            ref={formRef}
            onSubmit={onSubmit}
            className="flex flex-col justify-between gap-10"
          >
            <div className="space-y-10">
              <p className="max-w-md text-lg leading-relaxed text-muted normal-case">
                Open to freelance work, agency collaborations and remote full-time roles. Fill in the blanks and I&rsquo;ll
                reply soon.
              </p>

              <div className="space-y-8 text-3xl leading-[1.6] font-bold tracking-tight normal-case sm:text-4xl sm:leading-[1.55] xl:text-5xl">
                <p>
                  Hi Srikar, I&rsquo;m{' '}
                  <label className="sr-only" htmlFor="from_name">Your name</label>
                  <span className="whitespace-nowrap">
                    <input id="from_name" name="from_name" type="text" required autoComplete="name" placeholder="your name" className={blank} />,
                  </span>{' '}
                  and you can reach me at{' '}
                  <label className="sr-only" htmlFor="reply_to">Your email</label>
                  <span className="whitespace-nowrap">
                    <input id="reply_to" name="reply_to" type="email" required autoComplete="email" placeholder="you@email.com" className={blank} />.
                  </span>
                </p>

                <p>
                  I&rsquo;d like to talk about{' '}
                  <label className="sr-only" htmlFor="message">Your project</label>
                  <textarea id="message" name="message" required rows={1} placeholder="a project, an idea, a role…" className={`${blank} block w-full resize-none`} />
                </p>
              </div>
            </div>

            <div className="flex min-h-11 flex-wrap items-center gap-4">
              <Button type="submit" size="md" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send it'}
              </Button>
              <p role="status" aria-live="polite" className="text-sm">
                {status === 'success' && <span className="text-pop">Message sent. Thank you!</span>}
                {status === 'error' && <span className="text-red-400">{error}</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
