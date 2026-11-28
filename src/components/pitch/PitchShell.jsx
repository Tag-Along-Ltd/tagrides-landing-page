'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Download, Presentation, X, ChevronLeft, ChevronRight, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { Lockup } from '@/components/brand/Logo';
import { PitchOffline } from './PitchOffline';
import { OnlineStatusProvider } from './OnlineStatusProvider';
import pitch from '@/data/pitch.json';
import { cn } from '@/lib/utils';

const AUDIENCE_ORDER = ['investor', 'judge', 'customer'];

// PitchShell — outer chrome for /pitch.
//
// In SCROLL mode:
//   • Sticky header w/ brand lockup + audience tabs + Present + Download
//   • Top-pinned scroll progress bar
//
// In PRESENT mode (toggled by P key or the Present button):
//   • Header chrome hides
//   • Sections snap one-per-viewport
//   • Arrow keys / Space / Page-Down advance; Esc exits
//   • Slide counter pinned bottom-right, prev/next controls bottom-center
//
// Download triggers window.print(). A print stylesheet in globals.css
// hides chrome + forces page-break-after on each section so the printed
// (or save-as-PDF'd) artifact reads as a paper deck per audience.
export function PitchShell({
  audience = 'investor',
  onAudienceChange,
  presentMode = false,
  onPresentToggle,
  sectionKeys = [],
  children,
}) {
  const [progress, setProgress] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [toast, setToast] = useState(null);
  const [headerHeight, setHeaderHeight] = useState(0);
  const router = useRouter();
  const rootRef = useRef(null);
  const totalSlides = sectionKeys.length;

  // The two-row mobile header has a variable height. Measure it rather than
  // guessing a breakpoint-specific offset for section anchors and viewport fill.
  useEffect(() => {
    const root = rootRef.current;
    const header = root?.querySelector('[data-pitch-header]');
    if (!root || !header) return;

    function updateHeaderHeight() {
      const height = Math.ceil(header.getBoundingClientRect().height);
      setHeaderHeight(height);
      root.style.setProperty('--pitch-header-height', `${height}px`);
    }

    const observer = new ResizeObserver(updateHeaderHeight);
    observer.observe(header);
    updateHeaderHeight();
    return () => observer.disconnect();
  }, []);

  // Scroll progress + current-slide tracking
  useEffect(() => {
    let raf;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      const nextProgress = Math.min(1, Math.max(0, ratio));
      setProgress(nextProgress);

      // Scroll-spy rule: switch to a section once its top is within the
      // lower quarter of the viewport. This matches the pitch deck behavior:
      // as soon as the next slide is meaningfully entering, the rail should
      // advance. Use document offsets instead of viewport rect heuristics so
      // the final Ask slide is not stuck behind Milestones.
      const sections = sectionKeys
        .map((k) => document.getElementById(sectionIdFor(k)))
        .filter(Boolean);
      const activationY = window.scrollY + window.innerHeight * 0.75;
      let active = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= activationY) {
          active = i;
        }
      }

      // At exact bottom, force the final rendered section active even if the
      // browser reports fractional scroll positions during smooth scrolling.
      if (nextProgress >= 0.995 && sections.length > 0) {
        active = sections.length - 1;
      }
      setCurrentSlide(active);
    }
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [sectionKeys]);

  // Section navigation — used by both keyboard + the on-screen controls
  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(sectionKeys.length - 1, index));
      const el = document.getElementById(sectionIdFor(sectionKeys[clamped]));
      if (!el) return;

      const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const offset = presentMode ? 0 : headerHeight;
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset);
      window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
    },
    [sectionKeys, headerHeight, presentMode],
  );

  // Keyboard: P toggles present, arrows + space advance, Esc exits.
  // Active in both modes — P always toggles; arrows always navigate
  // (handy for the scroll view too).
  useEffect(() => {
    function onKey(e) {
      // Skip when typing into an input/textarea/contenteditable
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) {
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        if (e.metaKey || e.ctrlKey) return; // leave browser print alone
        e.preventDefault();
        onPresentToggle?.(!presentMode);
        return;
      }
      if (e.key === 'Escape' && presentMode) {
        e.preventDefault();
        onPresentToggle?.(false);
        return;
      }
      if (
        e.key === 'ArrowRight' ||
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' '
      ) {
        if (e.key === ' ' && !presentMode) return; // don't hijack space outside present
        e.preventDefault();
        goToSlide(currentSlide + 1);
        return;
      }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goToSlide(currentSlide - 1);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [presentMode, onPresentToggle, goToSlide, currentSlide]);

  // Download = navigate to the dedicated print route, which renders a
  // proper slide deck (landscape A4 per slide, designed for paper) and
  // auto-triggers window.print() via ?auto=1.  No more retrofitting
  // the web layout onto paper — the print surface is its own thing.
  const handleDownload = useCallback(async () => {
    // A print tab is a new document and may not inherit controller state until
    // the worker has finished its first navigation. Open only after readiness.
    if ('serviceWorker' in navigator) {
      await navigator.serviceWorker.ready;
      if (!navigator.serviceWorker.controller) {
        router.push(`/pitch/print?audience=${audience}&auto=1`);
        return;
      }
    }
    window.open(`/pitch/print?audience=${audience}&auto=1`, '_blank', 'noopener');
  }, [audience, router]);

  function handleAudienceKeyDown(event, key) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();

    const currentIndex = AUDIENCE_ORDER.indexOf(key);
    const nextIndex =
      event.key === 'Home'
        ? 0
        : event.key === 'End'
          ? AUDIENCE_ORDER.length - 1
          : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + AUDIENCE_ORDER.length) %
            AUDIENCE_ORDER.length;
    const nextAudience = AUDIENCE_ORDER[nextIndex];
    onAudienceChange?.(nextAudience);
    requestAnimationFrame(() =>
      document.querySelector(`[data-audience-tab="${nextAudience}"]`)?.focus(),
    );
  }

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <OnlineStatusProvider>
      <div
        ref={rootRef}
        className={cn(
          'relative isolate min-h-screen bg-background text-foreground',
          presentMode && 'pitch-present',
        )}
        data-audience={audience}
      >
        {/* Print attribution — only visible in @media print */}
        <div className="pitch-print-only">
          <div className="print-header">
            <div className="print-brand">TagRides · TAG-ALONG LTD</div>
            <div className="print-meta">
              {pitch.audiences[audience].label} Deck · {pitch.cover.version}
            </div>
          </div>
        </div>

        {/* Scroll progress bar (hidden in present + print) */}
        <div className="pitch-chrome pointer-events-none fixed top-0 left-0 z-50 h-[2px] w-full bg-foreground/5">
          <motion.div
            className="h-full origin-left bg-primary"
            style={{ scaleX: progress }}
            transition={{ ease: 'linear', duration: 0 }}
          />
        </div>

        {/* Top header (hidden in present + print) */}
        <header
          data-pitch-header
          className="pitch-chrome sticky top-0 z-40 w-full border-b border-border/40 bg-background/90 backdrop-blur-xl"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3 md:px-8 md:py-4">
            <Link
              href="/"
              aria-label="Back to tagrider.com"
              className="hidden shrink-0 transition hover:opacity-80 sm:block"
            >
              <Lockup size={28} />
            </Link>

            <div className="hidden h-6 w-px bg-border/50 md:block" />

            <nav
              role="tablist"
              aria-label="Pitch audience"
              className="grid min-w-0 flex-1 grid-cols-3 items-center gap-0.5 rounded-full bg-elevated/60 p-1 ring-1 ring-border/40 md:flex md:flex-none md:gap-1"
            >
              {AUDIENCE_ORDER.map((key) => {
                const cfg = pitch.audiences[key];
                const active = audience === key;
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={active}
                    tabIndex={active ? 0 : -1}
                    data-audience-tab={key}
                    onKeyDown={(event) => handleAudienceKeyDown(event, key)}
                    onClick={() => onAudienceChange?.(key)}
                    className={cn(
                      'relative min-w-0 whitespace-nowrap rounded-full px-1.5 py-1.5 text-center text-xs font-semibold transition md:px-4 md:py-2 md:text-sm',
                      active
                        ? 'text-primary-foreground'
                        : 'text-foreground-muted hover:text-foreground',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="audience-pill"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">
                      <span className="sm:hidden">{key === 'judge' ? 'Judge' : cfg.label}</span>
                      <span className="hidden sm:inline">{cfg.label}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onPresentToggle?.(true)}
                className="hidden items-center gap-2 rounded-full border border-border/60 px-3 py-2 text-xs font-semibold text-foreground-muted transition hover:border-border hover:text-foreground md:flex md:text-sm"
                aria-label="Enter present mode"
                title="Press P"
              >
                <Presentation className="size-4" />
                <span className="hidden lg:inline">Present</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:bg-primary-hover md:px-4 md:text-sm"
                aria-label={`Download ${pitch.audiences[audience].label} deck PDF`}
              >
                <Download className="size-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
          <PitchOffline />
          <div className="border-t border-border/40 px-3 py-1.5 text-center text-xs text-foreground-muted sm:px-4 sm:py-2">
            <Link
              href="/research/corridor-method"
              className="font-semibold text-primary-soft underline decoration-primary/40 underline-offset-4 transition hover:text-foreground"
            >
              Evidence &amp; method
            </Link>
            <span aria-hidden="true" className="mx-2 text-foreground-disabled">
              ·
            </span>
            Help put the first route to work.{' '}
            <Link
              href="/support"
              className="font-semibold text-primary-soft underline underline-offset-4"
            >
              Support the Lagos pilot
            </Link>
          </div>
        </header>

        {/* Main content — sections snap one-per-viewport in present mode */}
        <main id="main-content" className={cn('pitch-main', presentMode && 'pitch-present-main')}>
          {children}
        </main>

        {/* Right-edge section dot-rail. Desktop-only. Hides in present
          mode (the bottom bar covers nav already) and in print. */}
        {!presentMode && (
          <SectionDotRail
            sectionKeys={sectionKeys}
            currentSlide={currentSlide}
            onJump={goToSlide}
          />
        )}

        {/* Present-mode overlay UI */}
        <AnimatePresence>
          {presentMode && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.25 }}
              className="pitch-present-controls pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-end justify-between gap-4 p-4 md:p-6"
            >
              {/* Audience indicator (left) */}
              <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-elevated/95 px-4 py-2 text-xs font-mono uppercase tracking-[0.18em] text-foreground ring-1 ring-border/40 backdrop-blur md:text-sm">
                <span className="size-2 rounded-full bg-primary" />
                {pitch.audiences[audience].label}
              </div>

              {/* Navigation (center) */}
              <div className="pointer-events-auto flex items-center gap-2 rounded-full bg-elevated/95 p-1.5 ring-1 ring-border/40 backdrop-blur">
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide - 1)}
                  disabled={currentSlide === 0}
                  className="flex size-9 items-center justify-center rounded-full text-foreground-muted transition hover:bg-foreground/5 hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <div className="px-3 font-mono text-sm tabular-nums text-foreground">
                  {currentSlide + 1} <span className="text-foreground-muted/50">/</span>{' '}
                  {totalSlides}
                </div>
                <button
                  type="button"
                  onClick={() => goToSlide(currentSlide + 1)}
                  disabled={currentSlide >= totalSlides - 1}
                  className="flex size-9 items-center justify-center rounded-full text-foreground-muted transition hover:bg-foreground/5 hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent"
                  aria-label="Next slide"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>

              {/* Exit (right) */}
              <button
                type="button"
                onClick={() => onPresentToggle?.(false)}
                className="pointer-events-auto flex items-center gap-2 rounded-full bg-elevated/95 px-4 py-2 text-xs font-semibold text-foreground-muted ring-1 ring-border/40 backdrop-blur transition hover:text-foreground md:text-sm"
                aria-label="Exit present mode (Esc)"
              >
                <Minimize2 className="size-4" />
                <span className="hidden sm:inline">Exit</span>
                <kbd className="hidden rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[10px] sm:inline">
                  Esc
                </kbd>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast for ephemeral status (e.g. print hint) */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="pitch-chrome fixed bottom-6 left-1/2 z-50 flex max-w-[90vw] -translate-x-1/2 items-center gap-3 rounded-full bg-elevated/95 px-5 py-3 text-sm font-medium text-foreground shadow-xl ring-1 ring-border/60 backdrop-blur"
              role="status"
            >
              <span>{toast.msg}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="text-foreground-muted hover:text-foreground"
                aria-label="Dismiss"
              >
                <X className="size-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </OnlineStatusProvider>
  );
}

// Translate a section key (matches pitch.json) into a DOM id for
// scrollIntoView/anchor jumps. The Cover section uses #cover, etc.
// Customer-only sections sometimes alias to non-key ids — keep this
// table in sync with the id={...} attribute on each section component.
function sectionIdFor(key) {
  const aliases = {
    lagosCost: 'cost',
    problemPersonal: 'problem',
    howItWorks: 'how',
    pricingFair: 'pricing',
    appCTA: 'app',
  };
  return aliases[key] ?? key;
}

// Short navigator labels per section key. Kept terse so the right-edge
// tooltips read at a glance.
const NAV_LABELS = {
  cover: 'Cover',
  problem: 'Problem',
  problemPersonal: 'Why',
  lagosCost: 'Cost',
  solution: 'Solution',
  product: 'Product',
  market: 'Market',
  model: 'Model',
  gtm: 'GTM',
  competitive: 'Competition',
  traction: 'Traction',
  team: 'Team',
  financials: 'Financials',
  milestones: 'Milestones',
  impact: 'Impact',
  ask: 'Ask',
  support: 'Support',
  howItWorks: 'How',
  modes: 'Modes',
  safety: 'Safety',
  pricingFair: 'Pricing',
  appCTA: 'Join',
};

// Right-edge dot rail. Pure-CSS hover reveals the section label as a
// pill that slides in from the right. The active dot is filled teal +
// scaled; idle dots are border-only and muted. Click anywhere on a dot
// scrolls to that section.
function SectionDotRail({ sectionKeys, currentSlide, onJump }) {
  return (
    <nav
      aria-label="Section navigator"
      className="pitch-chrome pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 lg:block"
    >
      <ul className="flex flex-col items-end gap-2.5">
        {sectionKeys.map((key, i) => {
          const active = i === currentSlide;
          const label = NAV_LABELS[key] ?? key;
          return (
            <li key={key} className="pointer-events-auto group flex items-center gap-3">
              {/* Label pill — slides in from the right on hover */}
              <span
                className={cn(
                  'origin-right rounded-full bg-elevated/95 px-3 py-1 font-mono text-xs font-semibold text-foreground opacity-0 ring-1 ring-border/40 backdrop-blur transition duration-200',
                  'translate-x-2 group-hover:translate-x-0 group-hover:opacity-100',
                  active && 'opacity-100 translate-x-0 text-primary',
                )}
              >
                {label}
              </span>
              <button
                type="button"
                onClick={() => onJump(i)}
                aria-label={`Jump to ${label}`}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  'flex size-3 items-center justify-center rounded-full transition-all duration-300',
                  active
                    ? 'bg-primary ring-2 ring-primary/30 ring-offset-2 ring-offset-background scale-110'
                    : 'bg-foreground/20 hover:bg-foreground/60 hover:scale-110',
                )}
              />
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
