/* ============================================================
   MAIN JS — Animations, Navigation, Interactions
   ============================================================ */

'use strict';

// ─── NAV: scroll state + hamburger ───────────────────────────
const nav = document.querySelector('.nav');
const hamburger = document.querySelector('.nav__hamburger');
const mobileNav = document.querySelector('.nav__mobile');

if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

// ─── NAV: active link by current page ────────────────────────
(function markActiveNav() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav__link, .nav__mobile-link').forEach(link => {
    const href = link.getAttribute('href') || '';

    // Home — only match the root index, never sub-directory index pages
    if (href === 'index.html' || href === '../index.html' || href === '/' || href === '') {
      const isHome = (path === '/' || path === '' || /^(\/index\.html)$/.test(path));
      if (isHome) link.classList.add('active');
      return;
    }

    // General: normalise both paths and check for segment match
    const normalHref = href.replace(/^\.\.\//, '').replace(/\.html$/, '');
    const normalPath = path.replace(/\.html$/, '');
    // Match: path ends with the href segment (prevents partial word matches)
    if (normalHref && (normalPath === '/' + normalHref || normalPath.endsWith('/' + normalHref))) {
      link.classList.add('active');
    }
  });
})();

// ─── SCROLL REVEAL ───────────────────────────────────────────
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .stagger-children').forEach(el => {
    observer.observe(el);
  });
})();

// ─── TYPEWRITER (hero title) ──────────────────────────────────
(function initTypewriter() {
  const el = document.querySelector('[data-typewriter]');
  if (!el) return;

  const phrases = JSON.parse(el.dataset.typewriter || '[]');
  if (!phrases.length) return;

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let paused = false;

  function tick() {
    const current = phrases[phraseIdx];

    if (paused) {
      paused = false;
      setTimeout(tick, 1800);
      return;
    }

    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) {
        deleting = true;
        paused = true;
        setTimeout(tick, 20);
        return;
      }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }

    setTimeout(tick, deleting ? 40 : 80);
  }

  tick();
})();

// ─── SMOOTH SCROLL for anchor links ──────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h') || '68');
      const top = target.getBoundingClientRect().top + window.scrollY - offset - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ─── PROJECT CARD: keyboard accessibility ────────────────────
document.querySelectorAll('.project-card').forEach(card => {
  const link = card.querySelector('a');
  if (link) {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'article');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        link.click();
      }
    });
  }
});

// ─── COPY EMAIL on click ──────────────────────────────────────
document.querySelectorAll('[data-copy-email]').forEach(btn => {
  btn.addEventListener('click', () => {
    const email = btn.dataset.copyEmail;
    navigator.clipboard.writeText(email).then(() => {
      const original = btn.textContent;
      btn.textContent = '✓ Copied!';
      setTimeout(() => { btn.textContent = original; }, 2000);
    }).catch(() => {
      window.location.href = 'mailto:' + email;
    });
  });
});

// ─── YEAR in footer ───────────────────────────────────────────
document.querySelectorAll('[data-year]').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ─── RAIL HEIGHT SYNC ─────────────────────────────────────────
// Keeps each rail-cell vertically aligned with its project row.
// CSS alone can't do this because the rows and rail are sibling
// columns in the outer grid, not a shared subgrid.
(function syncRailHeights() {
  const rows = document.querySelectorAll('.project-row');
  const cells = document.querySelectorAll('.rail-cell');
  if (!rows.length || !cells.length) return;

  function apply() {
    rows.forEach((row, i) => {
      if (cells[i]) {
        cells[i].style.minHeight = row.offsetHeight + 'px';
      }
    });
  }

  // Run once on load (after fonts/images have settled)
  window.addEventListener('load', apply);
  apply();

  // Re-run on resize
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(apply);
    rows.forEach(r => ro.observe(r));
  } else {
    window.addEventListener('resize', apply, { passive: true });
  }
})();
