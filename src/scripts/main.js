import { MEDIA_SLOTS, renderMediaSlot } from './mediaConfig.js';
import { initShortcuts } from './shortcuts.js';

function initScrollReveals() {
  const nodes = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    nodes.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
  );

  nodes.forEach((el) => observer.observe(el));
}

function initMediaPlates() {
  const plates = document.querySelectorAll('[data-media-slot]');
  plates.forEach((el) => {
    const key = el.dataset.mediaSlot;
    if (!key) return;
    if (MEDIA_SLOTS[key]?.src) {
      renderMediaSlot(el, key);
    }
  });
}

function initNavigation() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const progressBar = document.getElementById('nav-progress');
  const burger = document.querySelector('.nav-burger');
  const drawer = document.getElementById('mobile-drawer');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link');

  const targets = navLinks
    .map((a) => a.getAttribute('href')?.replace('#', ''))
    .filter(Boolean);

  // Include #top so nav clears active state when scrolled at the hero
  const observeIds = ['top', ...targets];

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    observeIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateProgress);
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  if (burger && drawer) {
    const setOpen = (open) => {
      burger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    burger.addEventListener('click', () => {
      const isOpen = burger.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollReveals();
  initNavigation();
  initMediaPlates();
  initShortcuts();
});
