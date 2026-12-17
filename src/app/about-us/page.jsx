'use client';

import Link from 'next/link';
import { BookOpen, HandCoins, MapPin, ShieldCheck, Users, MessageCircle } from 'lucide-react';

import { Header } from '@/components/sections/Header';
import { Reveal, RevealStagger, RevealItem } from '@/components/sections/Reveal';
import { StoryFilm } from '@/components/sections/StoryFilm';
import { Footer } from '@/components/sections/Footer';
import survey from '@/data/lagos-rider-survey.json';
import brand from '@/data/brand.json';
import backedBy from '@/data/backed-by.json';

// An About page: who we are, why we started, what we hold ourselves to, and how
// to reach us. Deliberately no market sizing, growth charts or expansion maps;
// those live on /pitch for investors.

const VALUES = [
  {
    icon: HandCoins,
    title: 'Fair to drivers',
    body: 'Drivers already make the trip. We fill the empty seats on the way, never ask for a detour, and drivers keep most of every fare.',
  },
  {
    icon: Users,
    title: 'Fair to riders',
    body: 'You agree your fare with the driver before you move, and you only pay for the part of the road you ride.',
  },
  {
    icon: ShieldCheck,
    title: 'You know who you ride with',
    body: 'Before pickup you see the driver’s name, face and plate number, and every trip is recorded. Nobody should get into a car blind.',
  },
  {
    icon: MapPin,
    title: 'Built for how the city already moves',
    body: 'Lagos has shared rides for generations: danfo, keke, the neighbour heading your way. We add structure and trust to that; we don’t replace it.',
  },
];

const JOURNEY = [
  {
    when: '2020',
    title: 'The bus stop',
    body: 'Our founder was robbed in a “one chance” bus in Lagos, a car where the driver and the “passengers” work together. The question that followed: why are we still getting into strangers’ cars with no way of knowing who they are?',
  },
  {
    when: '2023',
    title: 'TAG-ALONG LTD',
    body: `We registered the company in Lagos. Between July and August, we asked ${survey.totalResponses} commuters what getting around costs them and what they wish were different. Price came first, then convenience and safety.`,
  },
  {
    when: '2024–25',
    title: 'Building',
    body: 'The first grant came from the Tony Elumelu Foundation. The app, the matching and the payments were built in Lagos, end to end.',
  },
  {
    when: '2026',
    title: 'On the road',
    body: 'In October a real rider and a real driver agreed a fare and shared their first trip on TagRides, and the app arrived on Google Play. TagRides is now live in production and setting up its Lagos pilot.',
  },
];

export default function AboutUsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground-muted">
      <Header />

      {/* INTRO */}
      <section className="relative isolate overflow-hidden">
        <div className="hero-light absolute inset-0 -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-4xl px-6 pt-28 pb-16 md:pt-36 md:pb-24">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              About us
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground md:text-6xl">
              We help people share the trips they are already making.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground-muted md:text-xl">
              {brand.name} is made by {brand.company}, a small team in Lagos. Every morning, cars
              with empty seats drive past people waiting at bus stops, going the same way. We built
              an app that lets them find each other, agree a fair price, and ride knowing who is
              who. It is live now, with our pilot running in Yaba / Mainland and Ikorodu.
            </p>
          </Reveal>
        </div>
      </section>

      {/* OUR STORY */}
      <section id="founder-film" className="relative scroll-mt-24 bg-surface/40">
        <div className="mx-auto max-w-5xl px-6 py-14 md:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              It started at a bus stop.
            </h2>
          </Reveal>
          <RevealStagger className="mt-12 grid gap-8 md:grid-cols-2 md:gap-x-12">
            {JOURNEY.map((step) => (
              <RevealItem key={step.when} className="border-l-2 border-primary/40 pl-5">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {step.when}
                </p>
                <p className="mt-1 font-display text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground-muted md:text-base">
                  {step.body}
                </p>
              </RevealItem>
            ))}
          </RevealStagger>
          <Reveal delay={0.1} className="mt-14">
            <p className="mb-4 text-sm text-foreground-muted">
              The full story, including footage from our first live trip:
            </p>
            <StoryFilm showSupportLink />
          </Reveal>
        </div>
      </section>

      {/* WHAT WE HOLD OURSELVES TO */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              What we stand for
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              The promises behind every trip.
            </h2>
          </Reveal>
          <RevealStagger className="mt-12 grid gap-5 sm:grid-cols-2">
            {VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <RevealItem
                  key={value.title}
                  className="rounded-3xl border border-border bg-surface p-7"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/30">
                    <Icon className="size-4" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted md:text-base">
                    {value.body}
                  </p>
                </RevealItem>
              );
            })}
          </RevealStagger>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="research" className="relative scroll-mt-24 bg-surface/40">
        <div className="mx-auto max-w-5xl px-6 py-14 md:py-24">
          <Reveal className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Who we are
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              A Lagos company, building for Lagos first.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-foreground-muted md:text-lg">
              {brand.name} was founded by Oniya Olaiya, an electrical and electronics engineer who
              builds the product end to end, from the app on your phone to the systems behind it. We
              test on Lagos roads, and what riders and drivers tell us shapes what we build next.
            </p>
          </Reveal>
          <div className="mt-8 rounded-2xl border border-border bg-background/40 p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Our rider research · July–August 2023
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground-muted md:text-lg">
              We surveyed {survey.totalResponses} Lagos riders. {survey.demandFactors[0].count}{' '}
              named pricing as a priority, {survey.demandFactors[1].count} named convenience, and{' '}
              {survey.demandFactors[2].count} named safety. This was a company research sample, not
              a statistically representative estimate for every Lagos resident.
            </p>
            <Link
              href="/blog/everyday-mobility-rider-budget-and-choice"
              className="mt-5 inline-flex text-sm font-semibold text-primary-soft underline decoration-primary/50 underline-offset-4"
            >
              Read the rider-affordability analysis and sources
            </Link>
          </div>

          <Reveal delay={0.1} className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-background/40 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                Company
              </p>
              <p className="mt-3 font-display text-lg font-semibold text-foreground">
                {brand.company}
              </p>
              <p className="mt-1 text-sm text-foreground-muted">
                Registered in Nigeria · RC 7125444
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
                {brand.location.fullAddress}
              </p>
            </div>
            <div className="rounded-3xl border border-border bg-background/40 p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-foreground-muted">
                Supported by
              </p>
              <ul className="mt-3 space-y-2 text-sm text-foreground">
                {backedBy.programs.map((program) => (
                  <li key={program.name}>{program.name}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* GET IN TOUCH */}
      <section className="relative">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center md:py-24">
          <Reveal>
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Talk to us
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-foreground-muted md:text-lg">
              Questions, ideas, a problem on a trip, or you would like to drive with us: message
              our 24/7 support line on WhatsApp, {brand.support.whatsapp}. In an emergency, call{' '}
              {brand.support.emergency}.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={brand.support.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary/90"
              >
                <MessageCircle className="size-4" />
                WhatsApp support (24/7)
              </a>
              <Link
                href="/help"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition hover:border-primary/50"
              >
                <BookOpen className="size-4" />
                Help centre
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
