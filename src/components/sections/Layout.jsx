// Shared homepage rhythm. Specialised hero/media layouts can vary inside this
// frame, but section starts, headings and body copy should feel like one page.
import { cn } from '@/lib/utils';
export function HomeSection({ id, className, children, ...props }) {
  return (
    <section id={id} className={cn('relative', className)} {...props}>
      <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">{children}</div>
    </section>
  );
}

export function HomeHeading({
  eyebrow,
  title,
  description,
  titleId,
  accent = 'primary',
  className,
  as = 'h2',
}) {
  const Heading = as;

  return (
    <div className={cn('max-w-3xl', className)}>
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-semibold uppercase tracking-[0.18em]',
            accent === 'accent' ? 'text-accent' : 'text-primary',
          )}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        id={titleId}
        className="mt-4 font-display text-3xl leading-[1.1] font-bold tracking-tight text-foreground md:text-5xl"
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-foreground-muted md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
