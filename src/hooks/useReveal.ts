import { useEffect, useRef, useState } from 'react';

/**
 * Returns a ref + boolean for a clip-path reveal on scroll — the element
 * stays fully present in the DOM (no layout shift) and un-clips/settles into
 * place the first time it crosses the viewport threshold. Deliberately not a
 * fade+translateY, which is the default every templated site reaches for.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        });
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, revealed };
}

export default useReveal;
