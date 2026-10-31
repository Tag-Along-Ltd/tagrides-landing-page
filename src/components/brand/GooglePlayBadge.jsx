import brand from '@/data/brand.json';
import { cn } from '@/lib/utils';

// "Get it on Google Play" as a TagRides button: same height, pill shape and
// type as the site's other calls to action, with Google's unmodified
// four-colour Play logo and Google's wording. Hidden until app.googlePlayLive.
//
// variant: 'surface' (dark page sections) | 'onPrimary' (on the teal CTA band)
export function GooglePlayBadge({ className = '', variant = 'surface' }) {
  if (!brand.app.googlePlayLive) return null;
  return (
    <a
      href={brand.app.googlePlay}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get TagRides on Google Play"
      className={cn(
        'group inline-flex h-12 shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-full pl-4 pr-6 transition',
        variant === 'onPrimary'
          ? 'bg-black/85 text-white ring-1 ring-white/20 hover:bg-black'
          : 'border border-border bg-surface text-foreground hover:border-primary/50 hover:bg-elevated',
        className,
      )}
    >
      <PlayLogo className="size-6 shrink-0 transition-transform group-hover:scale-105" />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium uppercase tracking-[0.14em] opacity-75">
          Get it on
        </span>
        <span className="mt-1 font-display text-base font-semibold tracking-tight">
          Google Play
        </span>
      </span>
    </a>
  );
}

// Google Play logo (official colours, unmodified geometry).
function PlayLogo({ className }) {
  return (
    <svg viewBox="0 0 24 26" className={className} aria-hidden="true">
      <path fill="#00D7FE" d="M1.04.46C.73.79.55 1.3.55 1.96v22.08c0 .66.18 1.17.49 1.5l.08.08 12.37-12.37v-.29L1.12.38z" />
      <path fill="#FFCE00" d="m17.61 17.38-4.12-4.13v-.29l4.13-4.13.09.05 4.88 2.78c1.4.79 1.4 2.09 0 2.89l-4.88 2.77z" />
      <path fill="#FF3A44" d="M17.71 17.33 13.49 13.1 1.04 25.55c.46.49 1.22.55 2.08.06l14.59-8.28" />
      <path fill="#00F076" d="M17.71 8.87 3.12.59C2.26.1 1.5.16 1.04.65L13.49 13.1z" />
    </svg>
  );
}
