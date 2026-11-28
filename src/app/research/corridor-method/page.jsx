import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Check, Route, ShieldCheck, Users } from 'lucide-react';

import { Header } from '@/components/sections/Header';
import { Footer } from '@/components/sections/Footer';
import { HomeSection, HomeHeading } from '@/components/sections/Layout';

export const metadata = {
  title: 'Corridor validation and product mechanics — TagRides',
  description:
    'How TagRides evaluates route-aligned demand, live driver supply, pickup feasibility, fare discovery, boarding commitment and settlement.',
};

const VALIDATION = [
  {
    title: 'Repeated journey overlap',
    body: 'Riders and drivers must already intend to travel in a compatible direction during a shared time window. A large city population is not a substitute for that overlap.',
  },
  {
    title: 'Reachable pickup and drop-off',
    body: 'We inspect the walking route, vehicle access, stopping conditions and practical destination—not just whether two lines intersect on a map.',
  },
  {
    title: 'Whole-journey economics',
    body: 'Compare the full cost to the rider’s practical destination, including connections and pickup effort. A low shared-seat quote alone is not proof of affordability.',
  },
  {
    title: 'Completed paid journeys and return use',
    body: 'Signups and expressed interest are not demand. The useful signals are a completed full-fare ride, reliable settlement and another paid journey on a natural commute day.',
  },
];

const MECHANICS = [
  [
    'Route and seat compatibility',
    'Drivers publish a destination or live intent and offered capacity. Matching checks the rider’s route and available seats.',
  ],
  [
    'Parallel, bounded price discovery',
    'A rider can offer to several drivers. Each driver accepts, declines or counters once; a counter is not an endless bidding loop.',
  ],
  [
    'Alternatives before commitment',
    'The first agreement becomes the selected pickup and later accepted agreements can remain backups. Selection is reversible before the boarding handshake.',
  ],
  [
    'Physical boarding commits the seat',
    'The rider joins and the driver confirms pickup. An accepted offer alone is not a guaranteed seat or a completed journey.',
  ],
  [
    'Settlement and trip record',
    'The agreed fare is held according to the payment method and settled at drop-off. Drivers see fee and net; riders see their own gross fare.',
  ],
];

export default function CorridorMethodPage() {
  return (
    <main id="main-content" className="min-h-screen bg-background text-foreground-muted">
      <Header />
      <HomeSection className="border-b border-border bg-surface/30">
        <Link
          href="/pitch#market"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary-soft transition hover:text-foreground"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back to the company deck
        </Link>
        <div className="mt-10">
          <HomeHeading
            eyebrow="Research and product method"
            title="How we decide whether a corridor is worth opening."
            as="h1"
            description="This is a planning method, not a claim of public-pilot results. We validate the journey before scaling acquisition or describing expansion as proven."
            accent="accent"
          />
        </div>
      </HomeSection>

      <HomeSection aria-labelledby="validation-heading">
        <h2 id="validation-heading" className="sr-only">
          Corridor validation method
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {VALIDATION.map((item, index) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-6 md:p-8"
            >
              <div className="flex items-center justify-between gap-4">
                <Route aria-hidden="true" className="size-5 text-primary" />
                <span className="font-mono text-xs text-foreground-disabled">0{index + 1}</span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted md:text-base">
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </HomeSection>

      <HomeSection aria-labelledby="mechanics-heading" className="bg-surface/40">
        <HomeHeading
          eyebrow="The product underneath the pitch"
          title="One live seat, from match to settlement."
          description="These are current Along mechanics, not aspirations. They are the product behaviour described in the market and alternatives sections of the deck."
          titleId="mechanics-heading"
        />
        <ol className="mt-12 space-y-4">
          {MECHANICS.map(([title, body], index) => (
            <li
              key={title}
              className="grid gap-3 border-l-2 border-primary/40 pl-5 md:grid-cols-[220px_1fr] md:gap-8"
            >
              <div className="flex items-start gap-3 font-display text-lg font-semibold text-foreground">
                <span className="mt-1 font-mono text-xs text-primary">0{index + 1}</span>
                {title}
              </div>
              <p className="text-sm leading-relaxed text-foreground-muted md:text-base">{body}</p>
            </li>
          ))}
        </ol>
      </HomeSection>

      <HomeSection aria-labelledby="evidence-heading" className="border-t border-border">
        <HomeHeading
          eyebrow="Evidence discipline"
          title="We separate product facts, research and future targets."
          titleId="evidence-heading"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            [
              ShieldCheck,
              'Product facts',
              'Current app behaviour, driver eligibility, route matching, offer states, pickup confirmation and settlement.',
            ],
            [
              Users,
              'Company research',
              'Our July–August 2023 survey of 210 riders and November 2024 route observations. Samples are described, not generalised.',
            ],
            [
              Check,
              'Pilot validation',
              'Corridor supply, completed paid journeys, retention, support needs and driver net outcomes remain to be measured in public operation.',
            ],
          ].map(([Icon, title, body]) => (
            <article key={title}>
              <Icon aria-hidden="true" className="size-5 text-primary" />
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground-muted">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
          <Link
            href="/about-us#research"
            className="inline-flex items-center gap-2 text-primary-soft underline decoration-primary/50 underline-offset-4"
          >
            Founder story and rider research <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/blog/marginal-zero-economics"
            className="inline-flex items-center gap-2 text-primary-soft underline decoration-primary/50 underline-offset-4"
          >
            Marginal route economics <ArrowUpRight className="size-4" />
          </Link>
          <Link
            href="/support"
            className="inline-flex items-center gap-2 text-primary-soft underline decoration-primary/50 underline-offset-4"
          >
            Pilot context and support <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </HomeSection>
      <Footer />
    </main>
  );
}
