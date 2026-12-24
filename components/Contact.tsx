'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import LeftBrace from '@/components/LeftBrace';
import RightBrace from '@/components/RightBrace';
import { Button } from '@/components/ds/primitives';
import Thanks from '@/components/Thanks';
import { cheer } from '@/lib/cheer';

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const AVATAR = '/myimage.png';
const CHEERED = 'contact:cheered';

// text-base keeps iOS from zooming in when a field is focused.
const field =
  'w-full border border-fg/15 bg-card px-5 text-base text-fg normal-case transition-colors placeholder:text-muted/60 ' +
  'hover:border-fg/30 focus:border-brand focus:outline-none';
const label = 'block pl-5 text-sm font-medium text-muted normal-case';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [sender, setSender] = useState('');

  // Confetti the first time this browser opens the page.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let stop: (() => void) | undefined;
    // Wait for the page transition to clear the screen.
    const timer = window.setTimeout(() => {
      try {
        if (localStorage.getItem(CHEERED)) return;
        localStorage.setItem(CHEERED, '1');
      } catch {
        return; // Storage blocked: skip rather than cheer on every visit.
      }
      stop = cheer();
    }, 900);
    return () => {
      window.clearTimeout(timer);
      stop?.();
    };
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('error');
      setError('The form is not set up yet. Please email me directly.');
      return;
    }

    setStatus('sending');
    setError('');
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
      setSender(String(new FormData(form).get('from_name') ?? '').trim());
      setStatus('success');
    } catch (err) {
      console.error('EmailJS send failed:', err);
      setStatus('error');
      setError('Something went wrong. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="w-full animate-page-in px-5 pt-4 pb-16 motion-reduce:animate-none">
      <div className="mx-auto w-full max-w-md">
        <header className="mb-6 space-y-1 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-fg normal-case sm:text-5xl">Say hello.</h1>
          <p className="text-base text-muted normal-case">Tell me what you have in mind and I&rsquo;ll reply soon.</p>
        </header>

        {status === 'success' ? (
          <Thanks name={sender} onAgain={() => setStatus('idle')} />
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label className={label} htmlFor="from_name">Name</label>
                <input id="from_name" name="from_name" type="text" required autoComplete="name" placeholder="Your name" className={`${field} h-12 rounded-full`} />
              </div>
              <div className="space-y-1.5">
                <label className={label} htmlFor="reply_to">Email</label>
                <input id="reply_to" name="reply_to" type="email" required autoComplete="email" placeholder="you@email.com" className={`${field} h-12 rounded-full`} />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className={label} htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows={3} placeholder="A project, an idea, a role…" className={`${field} resize-none rounded-3xl py-3`} />
            </div>

            <Button type="submit" size="md" className="w-full" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
            <p role="status" aria-live="polite" className="text-center text-sm text-red-400 normal-case empty:hidden">
              {status === 'error' && error}
            </p>
          </form>
        )}

        {/* Portrait held between the site's braces instead of sitting in a card. */}
        <figure className="group mt-6 flex flex-col items-center gap-3">
          <div className="flex h-32 items-center justify-center gap-1 text-brand">
            <span aria-hidden="true" className="flex h-full transition-transform duration-500 ease-out group-hover:-translate-x-2 motion-reduce:transition-none">
              <LeftBrace strokeWidth={2} />
            </span>
            <div className="relative size-28 overflow-hidden rounded-full">
              <Image src={AVATAR} alt="Srikar Chinthala" fill sizes="7rem" draggable={false} className="object-cover" />
            </div>
            <span aria-hidden="true" className="flex h-full transition-transform duration-500 ease-out group-hover:translate-x-2 motion-reduce:transition-none">
              <RightBrace strokeWidth={2} />
            </span>
          </div>
          <figcaption className="font-(family-name:--font-mono) text-xs tracking-[0.18em] text-muted uppercase">
            That&rsquo;s me, reading your message
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
