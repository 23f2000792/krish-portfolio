import React from 'react';
import { useReveal } from '../hooks/useReveal';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  as?: 'div' | 'span';
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Clip-path reveal wrapper: content is invisible behind a hard clip edge
 * and un-clips into place on first scroll intersection, with a slight
 * upward settle. Avoids the generic fade+translateY pattern.
 */
export const Reveal: React.FC<RevealProps> = ({ children, delayMs = 0, as = 'div', style, className }) => {
  const { ref, revealed } = useReveal(0.15);
  const Tag = as as any;

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...style,
        overflow: 'hidden',
        display: as === 'span' ? 'inline-block' : 'block',
      }}
    >
      <div
        style={{
          transform: revealed ? 'translateY(0)' : 'translateY(100%)',
          transition: `transform 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        }}
      >
        {children}
      </div>
    </Tag>
  );
};

export default Reveal;
