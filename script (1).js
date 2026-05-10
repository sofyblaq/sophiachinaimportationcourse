/* ══════════════════════════════════════
   CHINA IMPORT MASTERY — INTERACTIONS
   ══════════════════════════════════════ */

(function () {
  'use strict';

  /* ── NAV: scroll class ── */
  const nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── REVEAL ON SCROLL ── */
  const revealTargets = [
    '.fail-card',
    '.learn-item',
    '.get-item',
    '.chapter-card',
    '.who-card',
    '.review-card',
    '.after-step',
    '.problem-left',
    '.problem-right',
    '.get-left',
    '.get-right',
    '.pricing-left',
    '.pricing-right',
    '.final-inner',
    '.section-header',
  ];

  const allReveal = document.querySelectorAll(revealTargets.join(','));

  allReveal.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.transitionDelay = ((i % 4) * 0.08) + 's';
  });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  allReveal.forEach(function (el) {
    observer.observe(el);
  });

  /* ── SMOOTH ANCHOR SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

})();
