'use client';

import { motion } from 'motion/react';
import { ArrowRight, Route } from 'lucide-react';

import { PitchSection, SectionHeading } from '../motion/Section';
import { EvidenceLink } from '../EvidenceLink';
import pitch from '@/data/pitch.json';

// Market is an evidence ladder, not a generic TAM chart: independent need,
// a deliberately narrow operating wedge, then a labelled expansion scenario.
export function Market() {
  const data = pitch.market;

  return (
    <PitchSection id="market" tone="surface" watermark="none">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {data.evidence.map((item, index) => (
          <motion.article
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="flex flex-col rounded-2xl border-t-2 border-primary/60 bg-elevated/55 p-6 ring-1 ring-border/25"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-soft">
              {item.label}
            </p>
            <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-primary tabular-nums">
              {item.value}
            </p>
            <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
              {item.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
              {item.detail}
            </p>
            <EvidenceLink href={item.href} className="mt-5 text-xs">
              {item.sourceLabel}
            </EvidenceLink>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mt-6 grid gap-6 rounded-2xl bg-background/50 p-6 ring-1 ring-border/30 md:grid-cols-[1fr_auto] md:items-center md:p-8"
      >
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <Route aria-hidden="true" className="size-4" />
            The operating wedge
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
            {data.entry.title}
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground-muted md:text-base">
            {data.entry.detail}
          </p>
          <p className="mt-5 font-mono text-xs font-medium text-primary-soft md:text-sm">
            {data.entry.metric}
          </p>
        </div>
        <EvidenceLink href={data.entry.href} className="text-sm md:max-w-52">
          {data.entry.sourceLabel}
          <ArrowRight aria-hidden="true" className="ml-1 inline size-3" />
        </EvidenceLink>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mt-6 rounded-2xl border border-dashed border-border/70 p-6 md:p-8"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-xl font-bold text-foreground">
            Management expansion scenario · not a market forecast
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-foreground-muted">
            Illustrative annual rider fares
          </span>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {data.scale.map((item) => (
            <div key={item.label} className="border-l-2 border-primary/40 pl-4">
              <p className="font-display text-3xl font-extrabold text-primary tabular-nums">
                {item.display}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                {item.label}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-foreground-muted">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 border-t border-border/40 pt-4 text-xs leading-relaxed text-foreground-muted">
          {data.source} Volume assumptions are management inputs to be validated corridor by
          corridor; the independent sources above do not validate them.
        </p>
      </motion.div>
    </PitchSection>
  );
}
