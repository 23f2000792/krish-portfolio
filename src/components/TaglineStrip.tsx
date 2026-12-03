import React from 'react';
import { colors, fonts } from '../theme';
import { Marquee } from './Marquee';

/**
 * Tagline strip beneath the hero: a looping outlined-type marquee, matching
 * the reference's repeating "from idea to launch..." treatment, carrying
 * Krish's own line instead.
 */
export const TaglineStrip: React.FC = () => {
  return (
    <div style={{ padding: '3rem 0', borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }}>
      <Marquee text="Turning ideas into systems. Building with data. Leading through execution. " variant="outline" speedSec={32} />
    </div>
  );
};

export default TaglineStrip;
