import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * One cohesive hero entrance timeline and gentle scroll reveals.
 * Wrapped in gsap.matchMedia() so users with prefers-reduced-motion: reduce
 * immediately see the final settled state with zero animation.
 */
export function initPageMotion(): void {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const heroLogo = document.querySelector<HTMLElement>('[data-hero-logo]');
    const heroTargets = document.querySelectorAll<HTMLElement>('[data-hero-reveal]');

    if (heroLogo || heroTargets.length > 0) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      if (heroLogo) {
        heroTl.from(heroLogo, {
          scale: 1.04,
          opacity: 0,
          duration: 0.95,
          clearProps: 'transform,opacity',
        });
      }

      if (heroTargets.length > 0) {
        heroTl.from(
          heroTargets,
          {
            y: 20,
            opacity: 0,
            duration: 0.72,
            stagger: 0.08,
            clearProps: 'transform,opacity',
          },
          heroLogo ? '-=0.65' : 0
        );
      }
    }

    const revealGroups = document.querySelectorAll<HTMLElement>('[data-reveal-group]');
    revealGroups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
      if (items.length === 0) return;

      gsap.from(items, {
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 88%',
          once: true,
        },
      });
    });

    const singleReveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
    singleReveals.forEach((el) => {
      gsap.from(el, {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    });
  });
}
