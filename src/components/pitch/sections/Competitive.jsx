'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import { PitchSection, SectionHeading } from '../motion/Section';
import { EvidenceLink } from '../EvidenceLink';
import pitch from '@/data/pitch.json';

// Alternatives are examined by the job they do well and the boundary of that
// model. No speculative red-X feature checklist or claims of competitor failure.
export function Competitive() {
  const data = pitch.competitive;

  return (
    <PitchSection id="competitive" tone="elevated" watermark="none">
      <SectionHeading eyebrow={data.eyebrow} title={data.title} subtitle={data.subtitle} />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {data.alternatives.map((alternative, index) => (
          <motion.article
            key={alternative.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="rounded-2xl bg-surface/65 p-6 ring-1 ring-border/30 md:p-8"
          >
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground-muted">
              {alternative.example}
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
              {alternative.name}
            </h3>
            <div className="mt-5 border-l-2 border-primary/60 pl-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-soft">
                What it does well
              </p>
              <p className="mt-2 text-sm leading-relaxed text-foreground md:text-base">
                {alternative.strength}
              </p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-foreground-muted">
              {alternative.boundary}
            </p>
            <EvidenceLink href={alternative.href} className="mt-5 text-xs">
              {alternative.sourceLabel}
            </EvidenceLink>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="mt-6 rounded-2xl border-l-4 border-accent bg-background/50 p-6 md:p-8"
      >
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Our specific answer
        </p>
        <p className="mt-3 max-w-5xl font-display text-xl font-semibold leading-snug text-foreground md:text-2xl">
          {data.thesis}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-primary-soft md:text-sm">
          <span>Compatible route</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-primary" />
          <span>Parallel offers</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-primary" />
          <span>Options until boarding</span>
          <ArrowRight aria-hidden="true" className="size-3.5 text-primary" />
          <span>Recorded settlement</span>
        </div>
      </motion.div>

      <p className="mt-5 max-w-4xl text-xs leading-relaxed text-foreground-muted">{data.note}</p>
    </PitchSection>
  );
}
