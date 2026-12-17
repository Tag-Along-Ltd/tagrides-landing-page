'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { ArrowRight } from 'lucide-react';

import { Reveal } from './Reveal';
import brand from '@/data/brand.json';
import { GooglePlayBadge } from '@/components/brand/GooglePlayBadge';
import { landingApiPath } from '@/lib/landingApi';
import { HomeSection } from './Layout';

// Final CTA. TagRides is live in production and onboarding drivers and
// riders for the Lagos pilot:
//   1. Primary: the app (Google Play, or app.tagrider.com/signin). Drivers
//      sign up and are verified by the TagRides team before taking rides.
//   2. Secondary: "tell me when my area opens" email form for people
//      outside the current pilot areas (stored via /api/waitlist).
//
export function FinalCTA() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    try {
      const fd = new FormData(event.currentTarget);
      const res = await fetch(landingApiPath('/api/waitlist'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          website: fd.get('website') || '',
          source: 'homepage-final-cta',
        }),
      });
      if (res.ok) {
        const data = await res.json().catch(() => ({}));
        toast.success(
          data?.alreadySubscribed
            ? "You're already on the list. We'll email when your area opens."
            : "Got it. We'll email you when TagRides opens in your area.",
          { theme: 'dark' },
        );
        setEmail('');
        setStatus('done');
        setTimeout(() => setStatus('idle'), 1500);
        return;
      }
      const data = await res.json().catch(() => ({}));
      toast.error(data?.error || "Couldn't add you right now. Try again?", { theme: 'dark' });
      setStatus('idle');
    } catch {
      toast.error('Network hiccup. Try again?', { theme: 'dark' });
      setStatus('idle');
    }
  }

  return (
    <HomeSection id="join" className="overflow-hidden bg-primary text-white">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 0% 100%, rgba(245,158,11,0.25) 0, transparent 45%), radial-gradient(circle at 100% 0%, rgba(255,255,255,0.18) 0, transparent 50%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-display text-3xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Ride or drive in the Lagos pilot.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            TagRides is live on Google Play and at app.tagrider.com. Drivers apply in the app and
            are verified by our team before they take rides.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={brand.app.signinDriver}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-primary transition hover:bg-accent hover:text-accent-foreground"
            >
              Drive in the pilot
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <GooglePlayBadge variant="onPrimary" />
          </div>

          <p className="mt-12 text-sm font-semibold text-white/85">
            Outside Yaba / Mainland and Ikorodu? Tell us and we&rsquo;ll email you when your area
            opens.
          </p>

          {/* Area-opening email: secondary, for people outside the pilot areas */}
          <form
            onSubmit={handleSubmit}
            aria-busy={status === 'submitting'}
            className="mx-auto mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:items-center"
          >
            <label htmlFor="final-waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="final-waitlist-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@city.example"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === 'submitting'}
              className="h-12 flex-1 rounded-full border border-white/25 bg-white/10 px-5 text-sm text-white placeholder:text-white/60 backdrop-blur-md transition focus:border-white focus:outline-none focus:ring-2 focus:ring-white/50 disabled:opacity-60"
            />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-primary transition hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
            >
              {status === 'submitting' ? 'Adding…' : 'Notify me'}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mx-auto mt-3 max-w-md text-xs text-white/70">
            We use your email only to tell you when your area opens. Read our{' '}
            <Link href="/privacy" className="text-white underline underline-offset-4">
              privacy notice
            </Link>
            .
          </p>

          <p className="sr-only" role="status" aria-live="polite">
            {status === 'submitting'
              ? 'Adding your email.'
              : status === 'done'
                ? 'We will email you when your area opens.'
                : ''}
          </p>

          <p className="mt-8 text-xs uppercase tracking-[0.18em] text-white/65">
            Partners, press, investors:{' '}
            <Link
              href="mailto:hello@tagrider.com"
              className="text-white underline-offset-4 hover:underline"
            >
              talk to us
            </Link>
          </p>
        </Reveal>
      </div>
    </HomeSection>
  );
}
