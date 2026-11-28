'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';

import { Lockup } from '@/components/brand/Logo';
import brand from '@/data/brand.json';
import { cn } from '@/lib/utils';

const NAV = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Safety', href: '/#safety' },
  { label: 'About', href: '/about-us' },
  { label: 'Articles', href: '/blog' },
  { label: 'Help', href: '/help' },
  { label: 'Support', href: '/support' },
];

// Floating, translucent header — sits over every page hero without
// occluding the content. Backdrop blur so headlines + globe still read
// through. Sticky so the brand stays anchored as you scroll.
export function Header({ className }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b border-border/40 bg-background/90 backdrop-blur-xl',
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="TagRides home" className="transition hover:opacity-80">
          <Lockup size={28} />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 rounded-full bg-surface/70 p-1 text-sm font-medium text-foreground-muted ring-1 ring-border/50 lg:flex"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 transition hover:bg-elevated hover:text-foreground focus-visible:bg-elevated focus-visible:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Sticky CTA is driver-first — supply-side acquisition is the
         * pre-launch priority. Riders find the waitlist via the hero +
         * the FinalCTA section.
         */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface/60 px-3 text-xs font-semibold text-foreground transition hover:bg-elevated lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="size-4" />
            ) : (
              <Menu aria-hidden="true" className="size-4" />
            )}
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <a
            href={brand.app.signinDriver}
            className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition hover:bg-primary-hover"
          >
            <span className="sm:hidden">Drivers</span>
            <span className="hidden sm:inline">Pilot drivers</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-4 py-4 sm:px-6 lg:hidden"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setMenuOpen(false);
          }}
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2 rounded-2xl bg-surface/50 p-2 ring-1 ring-border/50">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 items-center rounded-xl px-3 py-2.5 text-sm font-medium text-foreground transition hover:bg-elevated focus-visible:bg-elevated"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
