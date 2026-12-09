import { useEffect } from 'react';

const revealTargets = [
  '.manifesto-copy',
  '.work-section .section-head',
  '.work-grid .work-image',
  '.cap-head',
  '.skill-grid .skill-group',
  '.lead-grid > div:first-child',
  '.lead-grid > div:first-child .impact-numbers > div',
  '.credentials-head',
  '.education-strip .education-card',
  '.writing-head',
  '.contact-top',
  '.contact-section > h2',
].join(',');

export default function ScrollMotion() {
  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const targets = Array.from(document.querySelectorAll<HTMLElement>(revealTargets));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -48px 0px' }
    );

    const staggerGroups = [
      '.work-grid .work-image',
      '.skill-grid .skill-group',
      '.lead-grid > div:first-child .impact-numbers > div',
      '.education-strip .education-card',
    ];

    staggerGroups.forEach((selector) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((target, index) => {
        target.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 75}ms`);
      });
    });

    targets.forEach((target) => {
      target.classList.add('scroll-reveal');
      observer.observe(target);
    });
    document.documentElement.classList.add('js', 'has-scroll-motion');

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('js', 'has-scroll-motion');
      targets.forEach((target) => {
        target.classList.remove('scroll-reveal', 'is-visible');
        target.style.removeProperty('--reveal-delay');
      });
    };
  }, []);

  return null;
}
