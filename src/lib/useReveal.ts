import { useEffect } from 'react';

/**
 * Elements that fade/slide in when scrolled into view. Applied automatically
 * to every page, including content that loads later (e.g. products).
 */
const SELECTOR = [
  '.section-heading',
  '.prose',
  '.vertical-card',
  '.product-card',
  '.why-item',
  '.industry-tile',
  '.step',
  '.application-card',
  '.grade-card',
  '.spec-table-wrap',
  '.highlight-box',
  '.packaging-row',
  '.value-item',
  '.mv-card',
  '.strength-list li',
  '.contact-card',
  '.vertical-empty',
  '.banner-vertical',
  '.form-card',
  '.enquiry-aside .check-list',
  '.hours',
  '.about-figure',
  '.about-location',
  '.cta-inner > *',
  '.center-actions',
].join(',');

const STAGGER_MS = 90;
const MAX_STAGGER = 5;
const DURATION_MS = 750;

export function useRevealAnimations(rootId = 'main') {
  useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    // Elements hidden by us but not yet revealed. Tracked so cleanup can undo
    // them: in React StrictMode (dev) effects run twice, and anything left
    // marked by the first run would otherwise stay invisible forever.
    const pending = new Set<HTMLElement>();

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          pending.delete(el);
          el.classList.add('is-visible');
          // Once revealed, drop the helper classes so the element's own hover
          // transitions apply without the reveal delay.
          const delay = parseInt(el.style.getPropertyValue('--reveal-delay')) || 0;
          window.setTimeout(() => {
            el.classList.remove('reveal', 'is-visible');
            el.style.removeProperty('--reveal-delay');
          }, delay + DURATION_MS + 50);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    const prepare = () => {
      root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.revealed) return;
        el.dataset.revealed = '1';
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.matches(SELECTOR))
          : [];
        const index = Math.max(0, siblings.indexOf(el));
        el.style.setProperty('--reveal-delay', `${Math.min(index, MAX_STAGGER) * STAGGER_MS}ms`);
        el.classList.add('reveal');
        pending.add(el);
        io.observe(el);
      });
    };

    const unhide = (el: HTMLElement) => {
      el.classList.remove('reveal', 'is-visible');
      el.style.removeProperty('--reveal-delay');
      delete el.dataset.revealed;
    };

    prepare();
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        prepare();
      });
    });
    mo.observe(root, { childList: true, subtree: true });

    // Safety net: if the observer never fires for something already scrolled
    // past (unusual browsers / webviews), show it rather than leave a gap.
    const failsafe = () => {
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          pending.delete(el);
          io.unobserve(el);
          unhide(el);
        }
      });
    };
    let failsafeTimer = 0;
    const onScroll = () => {
      window.clearTimeout(failsafeTimer);
      failsafeTimer = window.setTimeout(failsafe, 1500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(failsafeTimer);
      pending.forEach(unhide);
      pending.clear();
    };
  }, [rootId]);
}
