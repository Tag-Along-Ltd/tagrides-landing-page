'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ArrowRight, Check, MapPin, Route, ShieldCheck } from 'lucide-react';

import { Reveal } from './Reveal';
import { HomeHeading, HomeSection } from './Layout';

const SCREENS = [
  {
    image: '/assets/pitch/screen-search.png',
    shortLabel: 'Search',
    title: 'Choose where you are going',
    body: 'Type a place, drop a pin on the map, or open a shared Google Maps or location link.',
  },
  {
    image: '/assets/pitch/screen-confirm.png',
    shortLabel: 'Choose',
    title: 'Review route-matched drivers',
    body: 'See the suggested seat price and make your offer. Drivers already heading that way see the request.',
  },
  {
    image: '/assets/pitch/screen-negotiate-real.png',
    shortLabel: 'Agree',
    title: 'Agree the fare before pickup',
    body: 'Drivers accept or counter, never more than 30% above the suggested price. You pick the driver.',
  },
  {
    image: '/assets/pitch/screen-track-real.png',
    shortLabel: 'Ride',
    title: 'Track the ride live',
    body: 'Follow the driver on the map with alerts along the way. Pay cash or from your wallet; every ride keeps a trip record.',
  },
];

const DRIVER_POINTS = [
  'Pick up riders along the route you already drive',
  'Share the car: each rider has their own pickup, drop-off and price',
  'Accept offers or counter with +10%, +20% or +30%',
];

export function ProductJourney() {
  const [activeScreen, setActiveScreen] = useState(0);
  const screen = SCREENS[activeScreen];

  function handleTabKeyDown(event, index) {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? SCREENS.length - 1
          : (index + (event.key === 'ArrowRight' ? 1 : -1) + SCREENS.length) % SCREENS.length;
    setActiveScreen(next);
    document.getElementById(`journey-tab-${next}`)?.focus();
  }

  return (
    <HomeSection id="how-it-works" className="bg-surface/40">
      <Reveal>
        <div className="grid gap-6 md:grid-cols-[1fr_0.7fr] md:items-end md:gap-8">
          <HomeHeading
            eyebrow="How a ride works"
            title="One route. A clear flow for everyone in it."
            accent="accent"
          />
          <p className="text-base leading-relaxed text-foreground-muted md:text-lg">
            Riders offer a seat price and pick from the drivers who accept or counter. Drivers keep
            control of their route, seats and fare response.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid overflow-hidden rounded-3xl border border-border bg-elevated lg:grid-cols-[0.82fr_1.18fr]">
        <Reveal className="flex flex-col justify-between border-b border-border p-6 md:p-8 lg:border-r lg:border-b-0">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-primary ring-1 ring-primary/25">
              <Route className="size-3.5" />
              Driver control
            </div>
            <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-tight text-foreground md:text-4xl">
              Your normal route stays yours.
            </h3>
            <p className="mt-5 text-base leading-relaxed text-foreground-muted">
              TagRides adds matched demand around the trip you were making anyway. It does not turn
              your commute into a chain of blind pickup detours.
            </p>
            <ul className="mt-8 space-y-4">
              {DRIVER_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="size-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex items-center gap-3 border-t border-border pt-6 text-xs font-semibold uppercase tracking-[0.15em] text-foreground-disabled">
            <MapPin className="size-4 text-accent" />
            Pilot areas: Yaba / Mainland and Ikorodu
          </div>
        </Reveal>

        <div className="relative overflow-hidden bg-background p-6 md:p-8">
          <div className="hero-light absolute inset-0 opacity-50" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
            <div
              className="grid grid-cols-4 gap-1 rounded-2xl bg-surface p-1 ring-1 ring-border sm:gap-2"
              role="tablist"
              aria-label="Choose a rider app screen"
            >
              {SCREENS.map((item, index) => (
                <button
                  id={`journey-tab-${index}`}
                  key={item.shortLabel}
                  type="button"
                  role="tab"
                  aria-selected={activeScreen === index}
                  aria-controls="journey-screen-panel"
                  tabIndex={activeScreen === index ? 0 : -1}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  onClick={() => setActiveScreen(index)}
                  className={`flex min-h-11 min-w-0 flex-col items-center justify-center rounded-xl px-1 py-2 text-center text-xs font-semibold transition sm:flex-row sm:gap-1.5 sm:px-2 ${
                    activeScreen === index
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-foreground-muted hover:bg-elevated hover:text-foreground'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item.shortLabel}</span>
                </button>
              ))}
            </div>

            <div
              id="journey-screen-panel"
              role="tabpanel"
              aria-labelledby={`journey-tab-${activeScreen}`}
              aria-live="polite"
              className="mt-8 grid flex-1 gap-8 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-center md:grid-cols-[minmax(0,1fr)_260px]"
            >
              <div className="self-center">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Rider flow
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  {screen.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground-muted md:text-base">
                  {screen.body}
                </p>
                <div className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                  In the app today
                  <ShieldCheck className="size-4" />
                </div>
              </div>

              <div className="mx-auto w-[210px] md:w-[250px]">
                <div className="relative aspect-[768/1663] overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl shadow-primary/20 ring-1 ring-primary/20">
                  <Image
                    key={screen.image}
                    src={screen.image}
                    alt={screen.title}
                    fill
                    sizes="(max-width: 640px) 210px, 250px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
              <span className="font-mono text-xs text-foreground-disabled">
                {activeScreen + 1} / {SCREENS.length}
              </span>
              <button
                type="button"
                onClick={() => setActiveScreen((activeScreen + 1) % SCREENS.length)}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-hover"
              >
                Next screen
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </HomeSection>
  );
}
