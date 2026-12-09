import { useEffect, useRef } from 'react';

export default function PremiumCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const body = document.body;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let x = -100;
    let y = -100;
    let frame = 0;

    const hideCursor = () => body.classList.remove('has-premium-cursor');
    const onPointerMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;

      x = event.clientX;
      y = event.clientY;
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle(
        'is-text',
        Boolean(target?.closest('input, textarea, select, [contenteditable="true"]'))
      );
      cursor.classList.toggle(
        'is-hovering',
        Boolean(target?.closest('a, button, summary, [role="button"], [data-cursor="interactive"]'))
      );

      if (!frame) {
        frame = window.requestAnimationFrame(() => {
          cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
          body.classList.add('has-premium-cursor');
          frame = 0;
        });
      }
    };
    const onCapabilityChange = () => {
      if (!finePointer.matches || reducedMotion.matches) hideCursor();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('blur', hideCursor);
    document.addEventListener('pointerleave', hideCursor);
    finePointer.addEventListener('change', onCapabilityChange);
    reducedMotion.addEventListener('change', onCapabilityChange);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('blur', hideCursor);
      document.removeEventListener('pointerleave', hideCursor);
      finePointer.removeEventListener('change', onCapabilityChange);
      reducedMotion.removeEventListener('change', onCapabilityChange);
      if (frame) window.cancelAnimationFrame(frame);
      body.classList.remove('has-premium-cursor');
    };
  }, []);

  return (
    <div className="premium-cursor" ref={cursorRef} aria-hidden="true">
      <span className="premium-cursor-ring" />
      <span className="premium-cursor-core" />
    </div>
  );
}
