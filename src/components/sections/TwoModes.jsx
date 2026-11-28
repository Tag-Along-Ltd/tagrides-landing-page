'use client';

import { Users, User } from 'lucide-react';

import { Reveal, RevealStagger, RevealItem } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const MODES = [
  {
    key: 'along',
    eyebrow: 'The shared ride',
    title: 'Tag-Along',
    icon: Users,
    accent: 'primary',
    body: 'A rider joins a driver already heading that way and agrees a fare for their own journey. They pay for a shared seat, not a whole dedicated car.',
    best: [
      'Daily commutes',
      'Regular trips',
      'Anyone who’d rather pay less than have the car to themselves',
    ],
  },
  {
    key: 'direct',
    eyebrow: 'Coming later',
    title: 'Direct',
    icon: User,
    accent: 'accent',
    body: 'A dedicated whole-car option is planned for a later release. It is not available in the live journey today.',
    best: [
      'Hospital trips',
      'Late nights',
      'Sensitive meetings',
      'Anything you want to do privately',
    ],
  },
];

export function TwoModes() {
  return (
    <HomeSection id="modes">
      <Reveal>
        <HomeHeading
          eyebrow="Current focus: Tag-Along"
          title="Share a route. Agree your own fare."
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-6 md:grid-cols-2">
        {MODES.map((mode) => {
          const Icon = mode.icon;
          const isPrimary = mode.accent === 'primary';
          const accentClass = isPrimary ? 'border-primary/50' : 'border-accent/50';
          const iconWrap = isPrimary
            ? 'bg-primary/15 text-primary ring-primary/30'
            : 'bg-accent/15 text-accent ring-accent/30';
          const titleAccent = isPrimary ? 'text-primary' : 'text-accent';
          return (
            <RevealItem
              key={mode.key}
              className={`h-full rounded-3xl border ${accentClass} bg-elevated p-6 transition hover:shadow-[0_30px_90px_-30px_rgba(0,128,128,0.4)] md:p-8`}
            >
              <div
                className={`inline-flex size-12 items-center justify-center rounded-xl ring-1 ${iconWrap}`}
              >
                <Icon className="size-5" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                {mode.eyebrow}
              </p>
              <h3 className={`mt-2 font-display text-3xl font-bold tracking-tight ${titleAccent}`}>
                {mode.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-foreground-muted">{mode.body}</p>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                Best for
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {mode.best.map((b) => (
                  <li
                    key={b}
                    className="rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-foreground"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </HomeSection>
  );
}
