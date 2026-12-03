import type { CSSProperties } from 'react';

export const colors = {
  bg: 'var(--theme-bg)',
  bgAlt: 'var(--theme-bg-alt)',
  panel: 'var(--theme-panel)',
  border: 'var(--theme-border)',
  text: 'var(--theme-text)',
  textMuted: 'var(--theme-text-muted)',
  textFaint: 'var(--theme-text-faint)',
  accent: 'var(--theme-accent)',
  accent2: 'var(--theme-accent2)',
  accentSoft: 'var(--theme-accent-soft)',
  accent2Soft: 'var(--theme-accent2-soft)',
};

export const fonts = {
  display: '"Helvetica Neue", Helvetica, Arial, sans-serif',
  serif: 'Georgia, "Times New Roman", serif',
  mono: '"SF Mono", "Courier New", monospace',
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
};

// Centralized type scale so every section heading, label, and body style
// stays identical instead of drifting per-component.
export const type = {
  sectionLabel: {
    fontFamily: fonts.mono,
    fontSize: '0.78rem',
    letterSpacing: '0.02em',
  } as CSSProperties,
  h2: {
    fontFamily: fonts.serif,
    fontWeight: 400,
    fontStyle: 'italic',
    fontSize: 'clamp(2rem, 4.8vw, 3.8rem)',
    letterSpacing: '-0.01em',
    lineHeight: 1.2,
  } as CSSProperties,
  h3: {
    fontFamily: fonts.display,
    fontWeight: 700,
    fontSize: '1.2rem',
    letterSpacing: '-0.01em',
  } as CSSProperties,
  body: {
    fontFamily: fonts.sans,
    fontSize: '0.95rem',
    lineHeight: 1.75,
  } as CSSProperties,
  label: {
    fontFamily: fonts.mono,
    fontSize: '0.72rem',
  } as CSSProperties,
};

// One shared section padding so vertical rhythm matches across the page.
export const sectionPadding = '8rem 4vw';

// One shared card style so Projects / Credentials / education rows don't drift.
export const cardStyle: CSSProperties = {
  background: colors.panel,
  border: `1px solid ${colors.border}`,
  borderRadius: '14px',
};

// Subtle warm-to-transparent glow, used behind hero/section headers for depth
// without a literal "neon gradient" look.
export const glow = (color: string) =>
  `radial-gradient(circle at 20% 20%, ${color}22, transparent 60%)`;

// Alternating section backgrounds, so scrolling moves through distinct tonal
// zones instead of one flat canvas. Each is a near-black base with a faint
// tint toward one of the two accents, kept subtle enough that body text and
// cards still read clearly on top.
export const zones = {
  neutral: colors.bg,
  warm: 'var(--theme-zone-warm)',
  cool: 'var(--theme-zone-cool)',
};
