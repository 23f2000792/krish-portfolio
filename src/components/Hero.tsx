import React, { useEffect, useRef } from 'react';
import { colors, fonts } from '../theme';
import { Reveal } from './Reveal';
import { stats } from '../data';
import { heroPhoto } from '../brand/hero_photo';
import { resumePdf } from '../brand/resume';

const handleDownloadResume = () => {
  try {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Krish_Gupta_Resume.pdf';
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (err) {
    console.error('Resume download failed', err);
    window.open(resumePdf, '_blank', 'noopener,noreferrer');
  }
};

export const Hero: React.FC = () => {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      el.style.background = `radial-gradient(circle at ${x}% ${y}%, ${colors.accent}26, transparent 55%), radial-gradient(circle at ${100 - x}% ${100 - y}%, ${colors.accent2}1c, transparent 60%)`;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="top"
      className="hero-fullbleed"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '7rem 4vw 4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        ref={glowRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          transition: 'background 0.4s ease-out',
          background: `radial-gradient(circle at 20% 20%, ${colors.accent}26, transparent 55%), radial-gradient(circle at 80% 80%, ${colors.accent2}1c, transparent 60%)`,
        }}
      />

      {/* Portrait: large, offset accent frame behind it, faded into the background at the bottom so it feels integrated rather than a pasted photo. */}
      <Reveal
          className="hero-portrait"
          delayMs={120}
          style={{
            position: 'absolute',
            top: '50%',
            right: 'clamp(1vw, 4vw, 6vw)',
            transform: 'translateY(-50%)',
            zIndex: 1,
          }}
        >
          <div style={{ position: 'relative', width: 'clamp(260px, 26vw, 400px)' }}>
            <div
              style={{
                position: 'absolute',
                top: '22px',
                left: '22px',
                right: '-22px',
                bottom: '-22px',
                border: `1.5px solid ${colors.accent2}`,
                borderRadius: '20px',
                opacity: 0.6,
              }}
            />
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '2 / 3',
                borderRadius: '20px',
                overflow: 'hidden',
                border: `1px solid ${colors.border}`,
                boxShadow: `0 30px 70px -20px ${colors.accent}44`,
              }}
            >
              <img
                src={heroPhoto}
                alt="Krish Gupta"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(180deg, transparent 55%, ${colors.bg}cc 100%)`,
                }}
              />
            </div>
          </div>
        </Reveal>

      <div className="hero-copy" style={{ position: 'relative', zIndex: 2, maxWidth: '680px' }}>
        <div style={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: colors.accent, marginBottom: '1.5rem' }}>
          <Reveal>Data science, applied machine learning, software, and student operations.</Reveal>
        </div>

        <h1
          style={{
            fontFamily: fonts.display,
            fontWeight: 700,
            fontSize: 'clamp(3.6rem, 12vw, 9.5rem)',
            lineHeight: 0.92,
            letterSpacing: '-0.035em',
            margin: 0,
          }}
        >
          <Reveal style={{ color: colors.text }}>Krish</Reveal>
          <Reveal delayMs={100} style={{ color: colors.accent }}>Gupta.</Reveal>
        </h1>

        <div style={{ maxWidth: '560px', marginTop: '2.5rem' }}>
          <Reveal delayMs={160}>
            <p style={{ fontFamily: fonts.sans, fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', color: colors.textMuted, lineHeight: 1.7, margin: 0 }}>
              I study Data Science at IIT Madras and have pursued focused AI coursework at IIT Ropar. I enjoy turning analytical ideas into working software, testing them against real use cases, and bringing teams together to deliver.
            </p>
          </Reveal>
        </div>

        <div className="hero-actions" style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.9rem', flexWrap: 'wrap' }}>
          <Reveal delayMs={200}>
            <button
              onClick={handleDownloadResume}
              data-magnetic="true"
              style={{
                fontFamily: fonts.mono,
                fontSize: '0.8rem',
                fontWeight: 700,
                color: colors.bg,
                background: colors.accent,
                border: 'none',
                borderRadius: '24px',
                padding: '0.65rem 1.4rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              Download resume ↓
            </button>
          </Reveal>
          <Reveal delayMs={240}>
            <a href="#projects" className="hero-project-link">Explore selected work <span aria-hidden="true">↘</span></a>
          </Reveal>
        </div>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexWrap: 'wrap',
          gap: '3rem',
          marginTop: '4.5rem',
          paddingTop: '2rem',
          borderTop: `1px solid ${colors.border}`,
          maxWidth: '800px',
        }}
      >
        {stats.map((s, i) => (
          <Reveal key={s.label} delayMs={240 + i * 60}>
            <div>
              <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', color: i % 2 === 0 ? colors.accent : colors.accent2 }}>
                {s.value}
              </div>
              <div style={{ fontFamily: fonts.mono, fontSize: '0.72rem', color: colors.textFaint, marginTop: '0.35rem' }}>
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          right: '4vw',
          zIndex: 2,
          fontFamily: fonts.mono,
          fontSize: '0.7rem',
          color: colors.textFaint,
        }}
      >
        Punjab, India
      </div>
    </section>
  );
};

export default Hero;
