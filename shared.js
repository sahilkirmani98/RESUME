/* ═══════════════════════════════════════════════════════
   SHARED SYSTEMS — Sahil Kirmani Portfolio
═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── LOADER ─────────────────────────────────────── */
  const loader   = document.getElementById('loader');
  const loaderFill = document.getElementById('loaderFill');
  const loaderPct  = document.getElementById('loaderPct');
  let progress = 0;

  function updateLoader(val) {
    progress = Math.min(val, 100);
    if (loaderFill) loaderFill.style.width = progress + '%';
    if (loaderPct)  loaderPct.textContent  = Math.round(progress) + '%';
  }

  const loaderInterval = setInterval(() => {
    if (progress < 90) updateLoader(progress + Math.random() * 8 + 2);
  }, 120);

  function finishLoad() {
    clearInterval(loaderInterval);
    updateLoader(100);
    setTimeout(() => {
      if (loader) loader.classList.add('hide');
      document.body.classList.remove('is-loading');
      if (typeof onPageReady === 'function') onPageReady();
    }, 400);
  }

  if (document.readyState === 'complete') finishLoad();
  else window.addEventListener('load', finishLoad);

  /* ── PAGE TRANSITION ────────────────────────────── */
  const overlay = document.getElementById('pageTransition');

  function navigateTo(href) {
    if (!overlay) { window.location.href = href; return; }
    overlay.classList.add('enter');
    setTimeout(() => { window.location.href = href; }, 550);
  }

  // Intercept nav link clicks for smooth transitions
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[data-transition]').forEach(link => {
      link.addEventListener('click', e => {
        const href = link.getAttribute('href');
        if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || href.startsWith('tel') || href.startsWith('https://wa.me')) return;
        e.preventDefault();
        navigateTo(href);
      });
    });

    // Exit animation on page load
    if (overlay) {
      overlay.classList.add('enter');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.classList.remove('enter');
          overlay.classList.add('exit');
          setTimeout(() => overlay.classList.remove('exit'), 700);
        });
      });
    }
  });

  /* ── CUSTOM CURSOR ──────────────────────────────── */
  const cursorEl  = document.getElementById('cursor');
  const cursorDot = cursorEl && cursorEl.querySelector('.cursor__dot');
  const cursorRing = cursorEl && cursorEl.querySelector('.cursor__ring');
  let cx = 0, cy = 0, rx = 0, ry = 0;

  if (cursorEl) {
    document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
    (function animCursor() {
      rx += (cx - rx) * 0.12; ry += (cy - ry) * 0.12;
      if (cursorDot)  cursorDot.style.cssText  = `left:${cx}px;top:${cy}px`;
      if (cursorRing) cursorRing.style.cssText = `left:${rx}px;top:${ry}px`;
      requestAnimationFrame(animCursor);
    })();

    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', () => cursorEl.classList.add('cursor--hover'));
      el.addEventListener('mouseleave', () => cursorEl.classList.remove('cursor--hover'));
    });
  }

  /* ── SCROLL PROGRESS ────────────────────────────── */
  const scrollBar = document.getElementById('scrollBar');
  if (scrollBar) {
    window.addEventListener('scroll', () => {
      const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
      scrollBar.style.width = Math.min(pct, 100) + '%';
    }, { passive: true });
  }

  /* ── NAV SCROLL BEHAVIOR ────────────────────────── */
  const nav = document.getElementById('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  /* ── MOBILE MENU ────────────────────────────────── */
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav__links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── LENIS SMOOTH SCROLL ────────────────────────── */
  let lenis;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.scrollerProxy(document.documentElement, {
      scrollTop(val) { return arguments.length ? lenis.scrollTo(val, { immediate: true }) : window.scrollY; }
    });
  }

  /* ── REVEAL ON SCROLL ───────────────────────────── */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = entry.target.parentElement?.querySelectorAll('.reveal-up:not(.in-view)') || [];
        let delay = 0;
        siblings.forEach(sib => {
          if (sib === entry.target || !entry.target.contains(sib)) return;
          sib.style.transitionDelay = delay + 'ms'; sib.classList.add('in-view'); delay += 60;
        });
        entry.target.style.transitionDelay = entry.target.style.transitionDelay || '0ms';
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal-up').forEach(el => io.observe(el));
  }

  /* ── SKILL BARS ─────────────────────────────────── */
  function initSkillBars() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const bar = entry.target;
        const pct = bar.dataset.pct || '0';
        setTimeout(() => { bar.style.width = pct + '%'; }, 200);
        io.unobserve(bar);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.skill__bar').forEach(b => io.observe(b));
  }

  /* ── PROJECT CARD GLOW ──────────────────────────── */
  function initCardGlow() {
    document.querySelectorAll('.project__card').forEach(card => {
      const glow = card.querySelector('.project__card-glow');
      if (!glow || !window.matchMedia('(hover: hover)').matches) return;
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        glow.style.left = (e.clientX - r.left) + 'px';
        glow.style.top  = (e.clientY - r.top) + 'px';
      });
    });
  }

  /* ── COUNTER ANIMATION ──────────────────────────── */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    if (typeof gsap !== 'undefined') {
      gsap.to({ val: 0 }, { val: target, duration: 1.6, ease: 'power2.out',
        onUpdate: function() { el.textContent = Math.round(this.targets()[0].val); }
      });
    } else {
      let start = 0;
      const step = () => {
        start += Math.ceil(target / 40);
        el.textContent = Math.min(start, target);
        if (start < target) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }

  /* ── INIT EVERYTHING ON DOM READY ──────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initReveal();
    initSkillBars();
    initCardGlow();

    // Counter triggers
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll('.hero__stat-num[data-count]').forEach(el => io.observe(el));

    // Smooth hash scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const id = anchor.getAttribute('href').slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.4 });
        else target.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // GSAP extras
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      // Page hero parallax
      const ph = document.querySelector('.page-hero__content, .hero__content');
      if (ph) {
        gsap.to(ph, { yPercent: 16, ease: 'none',
          scrollTrigger: { trigger: ph.closest('section'), start: 'top top', end: 'bottom top', scrub: 1.2 }
        });
      }
    }
  });

  window.__SK_LENIS__ = () => lenis;
})();
