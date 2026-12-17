'use client';

import { BadgeCheck, MapPinned, Receipt } from 'lucide-react';

import { Reveal, RevealStagger, RevealItem } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const SIGNALS = [
  {
    icon: BadgeCheck,
    title: 'Know who you ride with',
    body: 'The TagRides team reviews every driver’s documents before they can take rides. Riders and drivers rate each other after trips.',
  },
  {
    icon: MapPinned,
    title: 'Keep the trip visible',
    body: 'Live tracking for rider and driver, with alerts and push notifications. Every ride keeps a trip record, and 24/7 support is on WhatsApp.',
  },
  {
    icon: Receipt,
    title: 'Agree before pickup',
    body: 'The agreed fare is recorded before pickup. Pay the driver in cash or from your TagRides wallet, topped up through Paystack.',
  },
];

export function Safety() {
  return (
    <HomeSection id="safety">
      <Reveal>
        <HomeHeading
          eyebrow="Built for accountable shared mobility"
          title="Accountability is built into every ride."
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-6 md:grid-cols-3">
        {SIGNALS.map((s) => {
          const Icon = s.icon;
          return (
            <RevealItem
              key={s.title}
              className="group h-full rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/40 hover:bg-elevated md:p-8"
            >
              <div className="inline-flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                <Icon aria-hidden="true" className="size-4" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{s.body}</p>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </HomeSection>
  );
}
