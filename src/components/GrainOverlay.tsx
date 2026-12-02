import React from 'react';

/**
 * Fine static noise/grain overlay rendered via inline SVG fractal noise,
 * tiled across the whole page at very low opacity. A classic high-craft
 * touch that keeps flat dark backgrounds from feeling sterile, without
 * introducing any animation cost (it's a static texture, not a loop).
 */
export const GrainOverlay: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 97,
        pointerEvents: 'none',
        opacity: 0.045,
        mixBlendMode: 'overlay',
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: '160px 160px',
      }}
    />
  );
};

export default GrainOverlay;
