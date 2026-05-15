/* ============================================================
   DINCHO BIKES — script.js
   Premium Dutch Bike Store · Maastricht
   ============================================================ */

'use strict';

/* ── DOM Ready ── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initParallax();
  initCounters();
  initFAQ();
  initGalleryLightbox();
  initBikeFilter();
  initContactForm();
  initReviewBars();
  initActiveNav();
  initHeroZoom();
});

/* ============================================================
   NAVBAR — scroll effect
   ============================================================ */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  const handler = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };

  window.addEventListener('scroll', handler, { passive: true });
  handler(); // run on load
}

/* ============================================================
   MOBILE MENU
   ============================================================ */
function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const menu   = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = toggle.classList.toggle('open');
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) {
      toggle.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ============================================================
   SCROLL REVEAL — Intersection Observer
   ============================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

/* ============================================================
   PARALLAX (CSS background-attachment fallback + JS enhance)
   ============================================================ */
function initParallax() {
  const parallaxBgs = document.querySelectorAll('.parallax-bg');
  if (!parallaxBgs.length) return;

  // Skip on mobile (performance)
  const isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);
  if (isMobile) return;

  const handler = () => {
    const scrollY = window.scrollY;
    parallaxBgs.forEach(bg => {
      const rect   = bg.closest('.parallax-section')?.getBoundingClientRect();
      if (!rect) return;
      const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * 0.25;
      bg.style.transform = `translateY(${offset}px)`;
    });
  };

  window.addEventListener('scroll', handler, { passive: true });
}

/* ============================================================
   ANIMATED COUNTERS
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.counter, 10);
      const dur    = 2000;
      const step   = 16;
      const inc    = target / (dur / step);
      let   cur    = 0;

      const tick = () => {
        cur += inc;
        if (cur >= target) {
          el.textContent = target + (el.dataset.suffix || '');
          return;
        }
        el.textContent = Math.floor(cur) + (el.dataset.suffix || '');
        requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
}

/* ============================================================
   FAQ ACCORDION
   ============================================================ */
function initFAQ() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      items.forEach(i => i.classList.remove('open'));
      // Toggle current
      if (!isOpen) item.classList.add('open');
    });
  });
}

/* ============================================================
   GALLERY LIGHTBOX
   ============================================================ */
function initGalleryLightbox() {
  const lightbox = document.querySelector('.lightbox');
  const closeBtn = document.querySelector('.lightbox-close');
  const lbImg    = document.querySelector('.lightbox img');
  if (!lightbox || !lbImg) return;

  const items = document.querySelectorAll('.gallery-item, .gallery-full-item');

  items.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeBtn?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ============================================================
   BIKE FILTER
   ============================================================ */
function initBikeFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.bike-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.type === filter;
        card.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
        if (match) {
          card.style.opacity   = '1';
          card.style.transform = 'scale(1)';
          card.style.display   = '';
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => {
            if (card.style.opacity === '0') card.style.display = 'none';
          }, 360);
        }
      });
    });
  });
}

/* ============================================================
   CONTACT FORM
   ============================================================ */
function initContactForm() {
  const form    = document.querySelector('.contact-form');
  const success = document.querySelector('.form-success');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    // Basic validation
    const inputs = form.querySelectorAll('[required]');
    let valid = true;
    inputs.forEach(inp => {
      if (!inp.value.trim()) {
        inp.style.borderColor = '#e53e3e';
        valid = false;
      } else {
        inp.style.borderColor = '';
      }
    });

    if (!valid) return;

    // Simulate submit
    const btn = form.querySelector('[type="submit"]');
    if (btn) {
      btn.textContent = 'Verzenden...';
      btn.disabled = true;
    }

    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.classList.add('show');
    }, 1200);
  });
}

/* ============================================================
   REVIEW BAR ANIMATION
   ============================================================ */
function initReviewBars() {
  const fills = document.querySelectorAll('.bar-fill');
  if (!fills.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.style.width = entry.target.dataset.width || '100%';
      io.unobserve(entry.target);
    });
  }, { threshold: 0.3 });

  fills.forEach(f => {
    f.dataset.width = f.style.width;
    f.style.width   = '0%';
    io.observe(f);
  });
}

/* ============================================================
   ACTIVE NAV LINK
   ============================================================ */
function initActiveNav() {
  const links    = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const path     = window.location.pathname.split('/').pop() || 'index.html';

  links.forEach(link => {
    const href = link.getAttribute('href')?.split('/').pop();
    if (href === path) link.classList.add('active');
  });
}

/* ============================================================
   HERO SUBTLE ZOOM on load
   ============================================================ */
function initHeroZoom() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;
  setTimeout(() => {
    heroBg.style.transform = 'scale(1.04)';
  }, 100);
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
