import React from 'react';
import { colors, fonts } from '../theme';

interface MarqueeProps {
  text: string;
  speedSec?: number;
  fontSize?: string;
  variant?: 'outline' | 'filled';
}

/**
 * Infinite horizontal ticker: the text is duplicated back-to-back and the
 * whole strip translates by exactly -50% in a looping CSS animation, so the
 * seam between repeats is invisible. Used for the tagline strip and the
 * capability/tag ticker, matching the reference's condensed marquee feel.
 */
export const Marquee: React.FC<MarqueeProps> = ({ text, speedSec = 28, fontSize = 'clamp(1.6rem, 4.5vw, 3.2rem)', variant = 'outline' }) => {
  const content = (
    <span
      style={{
        fontFamily: fonts.display,
        fontWeight: 700,
        fontSize,
        letterSpacing: '-0.01em',
        whiteSpace: 'nowrap',
        color: variant === 'outline' ? 'transparent' : colors.text,
        WebkitTextStroke: variant === 'outline' ? `1px ${colors.textMuted}` : undefined,
        paddingRight: '2rem',
      }}
    >
      {text}
    </span>
  );

  return (
    <div style={{ overflow: 'hidden', width: '100%' }}>
      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
      <div
        style={{
          display: 'flex',
          width: 'max-content',
          animation: `marqueeScroll ${speedSec}s linear infinite`,
        }}
      >
        {content}
        {content}
      </div>
    </div>
  );
};

export default Marquee;
