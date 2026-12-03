import React, { useEffect, useState } from 'react';
import { colors, fonts } from '../theme';

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'books', label: 'Books' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
];

type NavProps = { themeMode: 'dark' | 'light'; onToggleTheme: () => void };

export const Nav: React.FC<NavProps> = ({ themeMode, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.4, rootMargin: '-80px 0px -40% 0px' }
    );
    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: scrolled ? '1.1rem 4vw' : '1.75rem 4vw',
        background: scrolled ? 'var(--theme-nav-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? `1px solid ${colors.border}` : '1px solid transparent',
        transition: 'all 0.35s ease',
        gap: '1.5rem',
      }}
    >
      <button
        data-magnetic="true"
        onClick={() => scrollTo('top')}
        style={{
          fontFamily: fonts.display,
          fontSize: '0.95rem',
          fontWeight: 700,
          letterSpacing: '-0.01em',
          color: colors.text,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        Krish Gupta
      </button>
      <div
        style={{
          display: 'flex',
          gap: '1.75rem',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {navItems.map((item, i) => {
          const isActive = activeId === item.id;
          const accentColor = i % 2 === 0 ? colors.accent : colors.accent2;
          return (
            <button
              key={item.id}
              data-magnetic="true"
              onClick={() => scrollTo(item.id)}
              style={{
                fontFamily: fonts.sans,
                fontSize: '0.82rem',
                color: isActive ? colors.text : colors.textMuted,
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                flexShrink: 0,
                position: 'relative',
                paddingBottom: '0.3rem',
                transition: 'color 0.2s ease',
              }}
            >
              {item.label}
              <span
                style={{
                  position: 'absolute',
                  left: 0,
                  bottom: 0,
                  height: '2px',
                  width: isActive ? '100%' : '0%',
                  background: accentColor,
                  transition: 'width 0.25s ease',
                }}
              />
            </button>
          );
        })}
      </div>
      <button
        className="theme-toggle"
        type="button"
        onClick={onToggleTheme}
        aria-label={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
        title={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} mode`}
      >
        <span aria-hidden="true">{themeMode === 'dark' ? '☼' : '◐'}</span>
        <span>{themeMode === 'dark' ? 'Light' : 'Dark'}</span>
      </button>
    </nav>
  );
};

export default Nav;
