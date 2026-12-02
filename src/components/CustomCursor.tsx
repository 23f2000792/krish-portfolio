import React, { useEffect, useRef } from 'react';
import { colors } from '../theme';

/**
 * Custom cursor: a small dot that follows the pointer exactly, a larger
 * trailing ring that eases toward it with spring-like lag, and a soft
 * trailing glow that fades the accent color behind the ring for a bit of
 * drama without turning into a literal trail effect. Elements marked
 * data-magnetic="true" pull the ring toward their center and scale it up
 * when hovered.
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const glowEl = glowRef.current;
    if (!dot || !ring || !glowEl) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let glowX = mouseX;
    let glowY = mouseY;
    let targetScale = 1;
    let currentScale = 1;
    let activeColor = colors.accent;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;

      const target = (e.target as HTMLElement)?.closest('[data-magnetic="true"]');
      targetScale = target ? 2.4 : 1;
      activeColor = target ? colors.accent2 : colors.accent;
    };

    window.addEventListener('mousemove', onMove);

    let raf = 0;
    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      currentScale += (targetScale - currentScale) * 0.15;
      ring.style.transform = `translate(${ringX - 18}px, ${ringY - 18}px) scale(${currentScale})`;
      ring.style.borderColor = activeColor;
      glowEl.style.transform = `translate(${glowX - 60}px, ${glowY - 60}px)`;
      glowEl.style.background = `radial-gradient(circle, ${activeColor}33, transparent 70%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="custom-cursor" aria-hidden="true">
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '120px',
          height: '120px',
          pointerEvents: 'none',
          zIndex: 98,
        }}
      />
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          background: colors.accent,
          pointerEvents: 'none',
          zIndex: 100,
          mixBlendMode: 'difference',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '36px',
          height: '36px',
          borderRadius: '50%',
          border: `1px solid ${colors.accent}`,
          pointerEvents: 'none',
          zIndex: 99,
          transition: 'opacity 0.2s ease, border-color 0.2s ease',
        }}
      />
    </div>
  );
};

export default CustomCursor;
