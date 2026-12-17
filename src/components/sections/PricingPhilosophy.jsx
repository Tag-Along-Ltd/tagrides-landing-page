'use client';

import { Reveal } from './Reveal';
import { HomeSection } from './Layout';

const ROWS = [
  {
    service: 'Private ride-hail',
    journey: 'A car is dispatched for one private trip',
    pricing: 'Platform quote for the whole trip',
  },
  {
    service: 'Informal shared transport',
    journey: 'Passengers share a fixed or familiar route',
    pricing: 'Route or operator fare',
  },
  {
    service: 'TagRides',
    journey: "A rider joins a driver's existing route",
    pricing: 'Suggested seat price; rider offers, drivers accept or counter (max +30%)',
    highlight: true,
  },
];

export function PricingPhilosophy() {
  return (
    <HomeSection id="pricing" className="bg-primary text-white">
      {/* layered glow */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle at 12% 0%, rgba(255,255,255,0.12) 0, transparent 45%), radial-gradient(circle at 90% 100%, rgba(245,158,11,0.18) 0, transparent 50%)',
        }}
        aria-hidden="true"
      />
      <div className="relative">
        <Reveal>
          <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Public-transport fares are the benchmark.
            <br />
            <span className="text-white">The agreed fare stays visible.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">
            TagRides researched 30 Lagos routes in November 2024. In the app, each seat gets a
            suggested price of ₦300 plus ₦50 per km, with no per-minute charge. Rider and driver
            agree the final price before pickup, and it is recorded with the trip.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:hidden">
          {ROWS.map((row) => (
            <article
              key={row.service}
              className="rounded-2xl border border-white/15 bg-white/[0.06] p-6"
            >
              <h3 className="font-display text-xl font-semibold text-white">{row.service}</h3>
              <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Journey
                  </dt>
                  <dd className="mt-1 text-white/85">{row.journey}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
                    Pricing basis
                  </dt>
                  <dd className="mt-1 text-white/85">{row.pricing}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        {/* Comparison table */}
        <Reveal delay={0.1} className="mt-12 hidden md:block">
          <div
            className="overflow-x-auto rounded-3xl border border-white/15 bg-white/[0.06] backdrop-blur-sm"
            role="region"
            aria-label="Compare pricing models"
            tabIndex={0}
          >
            <table className="w-full min-w-[640px] text-left text-sm">
              <caption className="sr-only">How the TagRides pilot pricing model differs</caption>
              <thead className="border-b border-white/10 bg-white/[0.04] text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70">
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Service model
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Journey
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Pricing basis
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.service} className="border-b border-white/10 last:border-0">
                    <th scope="row" className="px-6 py-5 font-display font-semibold text-white">
                      {row.service}
                    </th>
                    <td className="px-6 py-5 text-white/85">{row.journey}</td>
                    <td className="px-6 py-5 text-white/85">{row.pricing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-white/70">Suggested price, not a fixed fare. Drivers pay a 15% platform fee and no other fees.</p>
        </Reveal>
      </div>
    </HomeSection>
  );
}
