'use client';

import Link from 'next/link';
import { ArrowUpRight, MapPin, Smartphone, Users } from 'lucide-react';

import { Reveal, RevealItem, RevealStagger } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const PROOF = [
  {
    icon: Smartphone,
    value: 'Private MVP',
    label: 'Flutter app and real-time trip flow in internal testing on AWS',
  },
  {
    icon: Users,
    value: '210',
    label: 'Lagos riders surveyed before the product was built',
  },
  {
    icon: Users,
    value: '90',
    label: 'Early waitlist signups, concentrated around the Yaba commute belt',
  },
  {
    icon: MapPin,
    value: '1 corridor',
    label: 'Focused pilot preparation around Yaba; the exact route is being agreed',
  },
];

export function TractionProof() {
  return (
    <HomeSection id="proof" className="bg-surface/40">
      <Reveal className="grid gap-6 md:grid-cols-[1fr_0.75fr] md:items-end md:gap-8">
        <HomeHeading
          eyebrow="Built from Lagos, not assumptions"
          title="Researched, built, and preparing for public launch."
          accent="accent"
        />
        <p className="text-base leading-relaxed text-foreground-muted md:text-lg">
          The first corridor is deliberately narrow: prove reliable matching on one daily commute,
          then expand with evidence.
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
