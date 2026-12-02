import React from 'react';
import { colors } from '../theme';

interface DrawLinkProps {
  href: string;
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent) => void;
}

/**
 * A text link whose underline draws in from 0 to full width on hover
 * (a width transition on a pseudo-element-like inner span), replacing a
 * static border-bottom. Reusable anywhere a link currently just has a
 * fixed underline or border.
 */
export const DrawLink: React.FC<DrawLinkProps> = ({ href, children, color = colors.text, style, target, rel, onClick }) => {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      data-magnetic="true"
      className="draw-link"
      style={{
        position: 'relative',
        display: 'inline-block',
        color,
        textDecoration: 'none',
        ...style,
      }}
    >
      <style>{`
        .draw-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 0%;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
        }
        .draw-link:hover::after {
          width: 100%;
        }
      `}</style>
      {children}
    </a>
  );
};

export default DrawLink;
