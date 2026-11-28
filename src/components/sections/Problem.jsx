'use client';

import { Wallet, ShieldAlert, CarFront } from 'lucide-react';

import { Reveal, RevealStagger, RevealItem } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const CARDS = [
  {
    icon: CarFront,
    title: 'The car is already moving.',
    body: 'You still buy the fuel. You still sit in traffic. The route still has to happen — but the empty seats earn nothing.',
  },
  {
    icon: Wallet,
    title: 'Daily ride-hail leaves most people behind.',
    body: 'Uber and Bolt fares assume one rider paying for the whole car. That works for occasional trips, not for the daily commute most people cannot avoid.',
  },
  {
    icon: ShieldAlert,
    title: 'Informal sharing needs structure.',
    body: 'People already share routes in minibuses, tricycles and informal lifts. What is missing is the verified profile, fare record, trip log and accountability.',
  },
];

export function Problem() {
  return (
    <HomeSection id="problem">
      <Reveal>
        <HomeHeading
          eyebrow="Why we built TagRides"
          title="The route already exists. The match does not."
          accent="accent"
        />
      </Reveal>

      <RevealStagger className="mt-12 grid gap-6 md:grid-cols-3">
        {CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <RevealItem
              key={card.title}
              className="group h-full rounded-2xl border border-border bg-surface p-6 transition hover:border-primary/40 hover:bg-elevated md:p-8"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition group-hover:bg-primary/20">
                <Icon aria-hidden="true" className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-foreground">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{card.body}</p>
            </RevealItem>
          );
        })}
      </RevealStagger>
    </HomeSection>
  );
}
