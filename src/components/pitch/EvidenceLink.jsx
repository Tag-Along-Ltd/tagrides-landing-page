import { ArrowUpRight, CloudOff } from 'lucide-react';
import { useOnlineStatus } from './OnlineStatusProvider';

// Evidence stays attached to the claim it supports. External references open
// in a new tab without taking the presenter out of the deck.
export function EvidenceLink({ href, children, className = '', print = false }) {
  const online = useOnlineStatus();

  if (print) {
    return <span className={className}>{children}</span>;
  }

  if (!online && href.startsWith('http')) {
    return (
      <span
        className={`inline-flex items-baseline gap-1 font-medium text-foreground-muted ${className}`}
        title="This external citation needs an internet connection"
      >
        <span>{children}</span>
        <CloudOff
          aria-label="External source requires internet"
          className="size-3 shrink-0 self-center"
        />
      </span>
    );
  }

  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className={`group/source inline-flex items-baseline gap-1 font-medium text-primary-soft underline decoration-primary/45 underline-offset-4 transition hover:text-foreground hover:decoration-primary ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden="true"
        className="size-3 shrink-0 self-center opacity-70 transition group-hover/source:translate-x-px group-hover/source:-translate-y-px group-hover/source:opacity-100"
      />
    </a>
  );
}

export function EvidenceNote({ children, className = '' }) {
  return (
    <p
      className={`max-w-3xl text-xs leading-relaxed text-foreground-muted md:text-sm ${className}`}
    >
      {children}
    </p>
  );
}
