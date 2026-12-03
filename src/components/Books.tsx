import React from 'react';
import { colors, fonts, zones, type } from '../theme';
import { Reveal } from './Reveal';
import { TiltCard } from './TiltCard';
import { books } from '../books';

export const Books: React.FC = () => {
  return (
    <section id="books" className="portfolio-aligned-section books-section" style={{ padding: '10rem 4vw', borderTop: `1px solid ${colors.border}`, background: zones.warm }}>
      <Reveal>
        <span style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent }}>05. Books</span>
      </Reveal>

      <h2
        style={{
          ...type.h2,
          color: colors.text,
          margin: '2rem 0 1rem',
          maxWidth: '700px',
        }}
      >
        <Reveal>Two books, written between semesters and events.</Reveal>
      </h2>

      <p style={{ fontFamily: fonts.sans, fontSize: '0.92rem', color: colors.textFaint, marginBottom: '3.5rem', maxWidth: '600px' }}>
        <Reveal delayMs={60}>Independently published, both available in paperback on Amazon.</Reveal>
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem', maxWidth: '1100px' }}>
        {books.map((book, i) => {
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <Reveal key={book.id} delayMs={i * 100}>
              <TiltCard
                maxTilt={5}
                style={{
                  background: colors.panel,
                  border: `1px solid ${colors.border}`,
                  borderRadius: '16px',
                  overflow: 'hidden',
                  height: '100%',
                }}
              >
                <div data-magnetic="true" style={{ display: 'flex', height: '100%' }}>
                  <div style={{ width: '10px', background: accentColor, flexShrink: 0 }} />
                  <div style={{ padding: '2.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <span style={{ fontFamily: fonts.mono, fontSize: '0.68rem', color: accentColor, letterSpacing: '0.03em' }}>
                      BOOK {String(i + 1).padStart(2, '0')} · {book.published}
                    </span>
                    <h3
                      style={{
                        fontFamily: fonts.serif,
                        fontStyle: 'italic',
                        fontWeight: 400,
                        fontSize: '1.9rem',
                        letterSpacing: '-0.01em',
                        color: colors.text,
                        margin: '1rem 0 0.3rem',
                        lineHeight: 1.15,
                      }}
                    >
                      {book.title}
                    </h3>
                    <div style={{ fontFamily: fonts.sans, fontSize: '0.92rem', color: colors.textMuted, marginBottom: '1.3rem' }}>
                      {book.subtitle}
                    </div>
                    <p style={{ fontFamily: fonts.sans, fontSize: '0.88rem', color: colors.textMuted, lineHeight: 1.75, flex: 1, margin: '0 0 1.5rem' }}>
                      {book.description}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                      <span style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textFaint }}>
                        {book.pages} pages
                      </span>
                      <a
                        href={book.buyUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontFamily: fonts.mono,
                          fontSize: '0.78rem',
                          color: colors.bg,
                          background: accentColor,
                          borderRadius: '24px',
                          padding: '0.6rem 1.3rem',
                          textDecoration: 'none',
                        }}
                      >
                        Buy on Amazon ↗
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Books;
