import React, { useEffect, useState } from 'react';
import { colors } from '../theme';

/**
 * Thin scroll-progress bar fixed to the very top of the viewport, filling
 * left to right as the visitor scrolls through the page. Uses the two
 * accents as a gradient so the fill itself carries some of the page's
 * color identity instead of being a plain single-color bar.
 */
export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '2px',
        zIndex: 60,
        background: 'transparent',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${progress * 100}%`,
          background: `linear-gradient(90deg, ${colors.accent}, ${colors.accent2})`,
          transition: 'width 0.1s linear',
        }}
      />
    </div>
  );
};

export default ScrollProgress;
