'use client';

import Link from 'next/link';
import { ArrowUpRight, MapPin, Smartphone, Users } from 'lucide-react';

import { Reveal, RevealItem, RevealStagger } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const PROOF = [
  {
    icon: Smartphone,
    value: 'Live',
    label: 'In production on Google Play and app.tagrider.com, with real riders, drivers and payments',
  },
  {
    icon: Users,
    value: '210',
    label: 'Lagos riders surveyed before the product was built',
  },
  {
    icon: Users,
    value: '90',
    label: 'Waitlist signups collected while the app was being built, mostly around Yaba',
  },
  {
    icon: MapPin,
    value: '2 pilot areas',
    label: 'Yaba / Mainland and Ikorodu are switched on for the Lagos pilot',
  },
];

export function TractionProof() {
  return (
    <HomeSection id="proof" className="bg-surface/40">
      <Reveal className="grid gap-6 md:grid-cols-[1fr_0.75fr] md:items-end md:gap-8">
        <HomeHeading
          eyebrow="Built from Lagos, not assumptions"
          title="Researched, built, and live in production."
          accent="accent"
        />
        <p className="text-base leading-relaxed text-foreground-muted md:text-lg">
          The Lagos pilot is deliberately narrow: two areas and verified drivers. We prove reliable
          matching there, then expand with evidence.
        </p>
      </Reveal>

      <RevealStagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PROOF.map((item) => {
          const Icon = item.icon;
          return (
            <RevealItem
              key={item.value}
              className="h-full rounded-2xl border border-border bg-elevated p-6"
            >
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <p className="mt-8 font-display text-3xl font-bold tracking-tight text-foreground">
                {item.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{item.label}</p>
            </RevealItem>
          );
        })}
      </RevealStagger>

      <Reveal delay={0.1} className="mt-8">
        <Link
          href="/pitch?audience=investor"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-hover"
        >
          See the research and company deck
          <ArrowUpRight className="size-4" />
        </Link>
      </Reveal>
    </HomeSection>
  );
}
