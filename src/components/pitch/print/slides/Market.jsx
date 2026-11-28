'use client';

import { Slide, SlideHeading } from '../Slide';
import pitch from '@/data/pitch.json';

// Market evidence is distinct from the management scenario. Source labels are
// readable on paper; the live deck carries the corresponding inline links.
export function PrintMarket({ page, total, audience, watermark }) {
  const d = pitch.market;

  return (
    <Slide page={page} total={total} audience={audience} watermark={watermark} section="Market">
      <SlideHeading eyebrow={d.eyebrow} title={d.title} subtitle={d.subtitle} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '5mm' }}>
        {d.evidence.map((item) => (
          <article
            key={item.label}
            style={{
              borderTop: '1px solid #008080',
              backgroundColor: '#1A1A1A',
              borderRadius: '3mm',
              padding: '5mm',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '6.5pt',
                letterSpacing: '0.14em',
                color: '#BFE5E5',
                margin: 0,
              }}
            >
              {item.label}
            </p>
            <p
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '24pt',
                fontWeight: 800,
                color: '#008080',
                margin: '3mm 0 0',
              }}
            >
              {item.value}
            </p>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '10pt',
                lineHeight: 1.25,
                color: '#E5E5E5',
                margin: '2mm 0 0',
              }}
            >
              {item.title}
            </h3>
            <p style={{ fontSize: '7.5pt', lineHeight: 1.4, color: '#B3B3B3', margin: '2mm 0 0' }}>
              {item.detail}
            </p>
            <p style={{ fontSize: '7pt', lineHeight: 1.35, color: '#BFE5E5', margin: '3mm 0 0' }}>
              {item.sourceLabel}
            </p>
          </article>
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 1fr',
          gap: '7mm',
          marginTop: '5mm',
          flex: 1,
          minHeight: 0,
        }}
      >
        <article style={{ backgroundColor: '#141414', borderRadius: '3mm', padding: '5mm 6mm' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '7pt',
              letterSpacing: '0.16em',
              color: '#F59E0B',
              margin: 0,
            }}
          >
            THE OPERATING WEDGE
          </p>
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15pt',
              color: '#E5E5E5',
              margin: '3mm 0 0',
            }}
          >
            {d.entry.title}
          </h3>
          <p style={{ fontSize: '8pt', lineHeight: 1.45, color: '#B3B3B3', margin: '3mm 0 0' }}>
            {d.entry.detail}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '7pt',
              lineHeight: 1.4,
              color: '#BFE5E5',
              margin: '4mm 0 0',
            }}
          >
            {d.entry.metric}
          </p>
        </article>

        <article style={{ border: '1px dashed #444', borderRadius: '3mm', padding: '5mm 6mm' }}>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '7pt',
              letterSpacing: '0.14em',
              color: '#B3B3B3',
              margin: 0,
            }}
          >
            MANAGEMENT SCENARIO · ANNUAL FARES
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '4mm',
              marginTop: '4mm',
            }}
          >
            {d.scale.map((item) => (
              <div key={item.label}>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '17pt',
                    fontWeight: 800,
                    color: '#008080',
                    margin: 0,
                  }}
                >
                  {item.display}
                </p>
                <p
                  style={{ fontSize: '7pt', fontWeight: 600, color: '#E5E5E5', margin: '1mm 0 0' }}
                >
                  {item.label}
                </p>
                <p
                  style={{
                    fontSize: '6.5pt',
                    lineHeight: 1.35,
                    color: '#B3B3B3',
                    margin: '1mm 0 0',
                  }}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '6.5pt', lineHeight: 1.35, color: '#888', margin: '4mm 0 0' }}>
            {d.source} Not an independent market forecast.
          </p>
        </article>
      </div>
    </Slide>
  );
}
