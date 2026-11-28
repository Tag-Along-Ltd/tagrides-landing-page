'use client';

import { Slide, SlideHeading } from '../Slide';
import pitch from '@/data/pitch.json';

// The alternatives slide gives each model credit before identifying the
// distinct Along combination. No red-X competitor feature matrix.
export function PrintCompetitive({ page, total, audience, watermark }) {
  const d = pitch.competitive;

  return (
    <Slide
      page={page}
      total={total}
      audience={audience}
      watermark={watermark}
      section="Alternatives"
    >
      <SlideHeading eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5mm', flex: 1 }}>
        {d.alternatives.map((alternative) => (
          <article
            key={alternative.name}
            style={{
              backgroundColor: '#1A1A1A',
              borderRadius: '3mm',
              padding: '5mm 6mm',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '6.5pt',
                letterSpacing: '0.16em',
                color: '#888',
                margin: 0,
              }}
            >
              {alternative.example}
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14pt',
                color: '#E5E5E5',
                margin: '2mm 0 0',
              }}
            >
              {alternative.name}
            </h3>
            <p
              style={{
                borderLeft: '1px solid #008080',
                paddingLeft: '3mm',
                fontSize: '8pt',
                lineHeight: 1.4,
                color: '#E5E5E5',
                margin: '3mm 0 0',
              }}
            >
              <strong style={{ color: '#BFE5E5' }}>Strength: </strong>
              {alternative.strength}
            </p>
            <p style={{ fontSize: '8pt', lineHeight: 1.4, color: '#B3B3B3', margin: '3mm 0 0' }}>
              {alternative.boundary}
            </p>
            <p style={{ fontSize: '6.5pt', lineHeight: 1.3, color: '#BFE5E5', margin: '3mm 0 0' }}>
              {alternative.sourceLabel}
            </p>
          </article>
        ))}
      </div>

      <div
        style={{
          borderLeft: '2px solid #F59E0B',
          backgroundColor: '#141414',
          padding: '4mm 6mm',
          marginTop: '5mm',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '7pt',
            letterSpacing: '0.16em',
            color: '#F59E0B',
            margin: 0,
          }}
        >
          OUR SPECIFIC ANSWER
        </p>
        <p
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '12pt',
            lineHeight: 1.35,
            fontWeight: 600,
            color: '#E5E5E5',
            margin: '2mm 0 0',
          }}
        >
          {d.thesis}
        </p>
      </div>
    </Slide>
  );
}
