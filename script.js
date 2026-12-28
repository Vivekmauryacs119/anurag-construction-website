/* ==========================================================================
   ANURAG CONSTRUCTION — Lightweight Interactive Script (No Dependencies)
   Handles sticky nav, active scroll spy, mobile drawer, animated counters,
   project filtering, detail modals, testimonial carousel, quote form & copy.
   ========================================================================== */

(() => {
  'use strict';

  const PHONE_WHATSAPP = '919455729841';
  const COMPANY_EMAIL = 'anuragconstruction262@gmail.com';

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  let toastTimer;
  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
  }

  /* ---------- Dynamic Year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Sticky Header & Back-to-Top ---------- */
  const header = $('#header');
  const backToTop = $('#backToTop');
  const navLinks = $$('.nav__link[href^="#"]');
  const sections = navLinks
    .map(link => document.getElementById(link.getAttribute('href').slice(1)))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', y > 24);
      if (backToTop) backToTop.classList.toggle('is-visible', y > 480);

      // Scroll-spy active link
      let currentId = 'home';
      const offset = y + 140;
      for (const sec of sections) {
        if (sec.offsetTop <= offset) currentId = sec.id;
      }
      navLinks.forEach(link => {
        const href = link.getAttribute('href').slice(1);
        link.classList.toggle('is-active', href === currentId);
      });
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile Drawer ---------- */
  const menuToggle = $('#menuToggle');
  const drawer = $('#mobileDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const drawerClose = $('#drawerClose');

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop || !menuToggle) return;
    drawer.classList.toggle('is-open', open);
    drawerBackdrop.classList.toggle('is-open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  }

  if (menuToggle) menuToggle.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));
  $$('.drawer__link').forEach(link => link.addEventListener('click', () => setDrawer(false)));

  /* ---------- Scroll Reveal Animations ---------- */
  const reveals = $$('.reveal');
  function revealInSection(target) {
    if (!target) return;
    $$('.reveal', target).forEach(el => el.classList.add('is-visible'));
    if (target.classList.contains('reveal')) target.classList.add('is-visible');
  }

  if ('IntersectionObserver' in window && reveals.length) {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -10px 0px' }
    );
    reveals.forEach(el => revealObs.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  // Reveal target section immediately on anchor click so jumps feel instant
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href').slice(1);
      if (id) revealInSection(document.getElementById(id));
    });
  });

  /* ---------- Animated Stat Counters ---------- */
  const statValues = $$('.stat__value[data-target]');
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;
    const duration = 1350;
    statValues.forEach(el => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || '';
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  const statsGrid = $('#statsGrid');
  if (statsGrid && 'IntersectionObserver' in window) {
    const statObs = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    statObs.observe(statsGrid);
  }

  /* ---------- Project Portfolio Filter ---------- */
  const filterBtns = $$('.filter-btn');
  const projectCards = $$('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach(card => {
        const cats = (card.dataset.category || '').split(/\s+/);
        const match = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* ---------- Project Detail Modal Data ---------- */
  const PROJECTS = {
    commercial: {
      img: 'assets/project-commercial.jpg',
      tag: 'Civil Construction',
      title: 'Corporate Glass Tower',
      location: 'Gorakhpur, UP',
      scope: 'Civil + MEP',
      duration: '14 Months',
      service: 'Civil Construction',
      desc: 'A landmark multi-story commercial office complex engineered with a high-strength RCC frame, energy-reflective structural glazing, dedicated basement parking, fire safety risers, and integrated electrical power distribution.',
      highlights: [
        'Seismic-resistant RCC structure',
        'Curtain wall glass & ACP facade',
        'Complete LT panel & backup DG setup',
        'Delivered on schedule & budget'
      ]
    },
    transmission: {
      img: 'assets/project-transmission.jpg',
      tag: 'Electrical Solutions',
      title: '132kV Transmission Line',
      location: 'Deoria District, UP',
      scope: 'HT Line Works',
      duration: '9 Months',
      service: 'Substation & Power Distribution',
      desc: 'End-to-end execution of high-voltage steel lattice transmission towers, including soil testing, RCC chimney foundations, galvanised tower erection, ACSR conductor stringing, and insulation verification.',
      highlights: [
        'Heavy RCC tower foundations',
        'Precision lattice erection & alignment',
        'Sag-tension & earthing compliance',
        'Zero-incident safety track record'
      ]
    },
    highway: {
      img: 'assets/project-highway.jpg',
      tag: 'Infrastructure',
      title: 'Expressway Flyover Bridge',
      location: 'Eastern UP Corridor',
      scope: 'Civil + Lighting',
      duration: '16 Months',
      service: 'Infrastructure & Industrial',
      desc: 'High-volume urban flyover and concrete approach corridor engineered for heavy freight loads, featuring reinforced concrete piers, safety crash barriers, stormwater drains, and LED street lighting poles.',
      highlights: [
        'Deep pile & pier cap engineering',
        'Smooth deck surface & expansion joints',
        'Stormwater drainage & retaining walls',
        'High-mast & LED highway lighting'
      ]
    },
    substation: {
      img: 'assets/project-substation.jpg',
      tag: 'Infrastructure & Electrical',
      title: '33/11kV Grid Substation',
      location: 'Ballia & Deoria, UP',
      scope: 'Civil + Grid',
      duration: '8 Months',
      service: 'Substation & Power Distribution',
      desc: 'Complete outdoor switchyard civil preparation, steel gantry erection, ceramic insulators, power transformers, lightning arresters, and weather-protected control room building constructed to utility specifications.',
      highlights: [
        'Yard leveling, fencing & gravel spread',
        'Power transformer & breaker bays',
        'Control room civil & relay wiring',
        'Grid synchronization & energization'
      ]
    }
  };

  /* ---------- Modal Management ---------- */
  const quoteModal = $('#quoteModal');
  const projectModal = $('#projectModal');
  let activeModal = null;

  function openModal(modal) {
    if (!modal) return;
    setDrawer(false);
    activeModal = modal;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    const firstInput = $('input, select, button', modal);
    if (firstInput) setTimeout(() => firstInput.focus(), 120);
  }

  function closeModal(modal = activeModal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    activeModal = null;
  }

  $$('[data-open-quote]').forEach(btn => {
    btn.addEventListener('click', () => {
      const service = btn.dataset.service;
      if (service) {
        const sel = $('#mService');
        if (sel) sel.value = service;
      }
      openModal(quoteModal);
    });
  });

  $$('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal')));
  });

  [quoteModal, projectModal].forEach(modal => {
    if (!modal) return;
    modal.addEventListener('click', e => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (activeModal) closeModal();
      else setDrawer(false);
    }
  });

  function showProjectDetails(key) {
    const data = PROJECTS[key];
    if (!data || !projectModal) return;

    $('#projectModalImg').src = data.img;
    $('#projectModalImg').alt = data.title;
    $('#projectModalTag').textContent = data.tag;
    $('#projectModalTitle').textContent = data.title;
    $('#projectModalLoc').textContent = data.location;
    $('#projectModalScope').textContent = data.scope;
    $('#projectModalDuration').textContent = data.duration;
    $('#projectModalDesc').textContent = data.desc;

    const list = $('#projectModalHighlights');
    list.innerHTML = data.highlights
      .map(item => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>${item}</li>`)
      .join('');

    const cta = $('#projectModalCta');
    cta.onclick = () => {
      closeModal(projectModal);
      const sel = $('#mService');
      if (sel) sel.value = data.service;
      openModal(quoteModal);
    };

    openModal(projectModal);
  }

  projectCards.forEach(card => {
    card.addEventListener('click', () => showProjectDetails(card.dataset.project));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showProjectDetails(card.dataset.project);
      }
    });
  });

  /* ---------- Testimonial Carousel ---------- */
  const track = $('#carouselTrack');
  const dotsWrap = $('#carouselDots');
  const prevBtn = $('#prevSlide');
  const nextBtn = $('#nextSlide');
  const slides = track ? $$('.testimonial-card', track) : [];
  let slideIdx = 0;
  let autoTimer;

  if (track && slides.length > 0 && dotsWrap) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel__dot' + (idx === 0 ? ' is-active' : '');
      dot.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx, true));
      dotsWrap.appendChild(dot);
    });

    const dots = $$('.carousel__dot', dotsWrap);

    function goToSlide(index, resetTimer = false) {
      slideIdx = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${slideIdx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('is-active', i === slideIdx));
      if (resetTimer) startAuto();
    }

    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goToSlide(slideIdx + 1), 5500);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(slideIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(slideIdx + 1, true));

    const carousel = $('#testimonialCarousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
      carousel.addEventListener('mouseleave', startAuto);

      // Touch swipe support
      let startX = 0;
      carousel.addEventListener('touchstart', e => {
        startX = e.changedTouches[0].screenX;
      }, { passive: true });
      carousel.addEventListener('touchend', e => {
        const diff = e.changedTouches[0].screenX - startX;
        if (Math.abs(diff) > 45) goToSlide(diff < 0 ? slideIdx + 1 : slideIdx - 1, true);
      }, { passive: true });
    }
    startAuto();
  }

  /* ---------- Copy-to-Clipboard Buttons ---------- */
  $$('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  /* ---------- Quote Form Validation & Smart Dispatch ---------- */
  $$('.quote-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();

      // Clear previous errors
      $$('.form-error', form).forEach(el => (el.textContent = ''));
      const feedback = $('.form-feedback', form);
      if (feedback) feedback.classList.remove('is-visible');

      const name = form.elements.name?.value.trim() || '';
      const phone = form.elements.phone?.value.trim() || '';
      const email = form.elements.email?.value.trim() || '';
      const service = form.elements.service?.value.trim() || '';
      const location = form.elements.location?.value.trim() || 'Not specified';
      const message = form.elements.message?.value.trim() || '';

      let valid = true;
      function flag(fieldName, errText) {
        const input = form.elements[fieldName];
        const err = input?.parentElement?.querySelector('.form-error');
        if (err) err.textContent = errText;
        valid = false;
      }

      if (name.length < 2) flag('name', 'Please enter your full name.');
      if (!/[\d\s+\-()]{8,}/.test(phone)) flag('phone', 'Please enter a valid phone number.');
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) flag('email', 'Please enter a valid email address.');
      if (!service) flag('service', 'Please select a service.');
      if (message.length < 8) flag('message', 'Please add a brief project description.');

      if (!valid) return;

      const summaryText = [
        `Hello Anurag Construction,`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service: ${service}`,
        location && location !== 'Not specified' ? `Location: ${location}` : null,
        `Details: ${message}`
      ].filter(Boolean).join('\n');

      const waUrl = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(summaryText)}`;
      const mailUrl = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(`Project Inquiry: ${service} — ${name}`)}&body=${encodeURIComponent(summaryText)}`;

      if (feedback) {
        feedback.innerHTML = `
          <strong>Thank you, ${name.replace(/[<>&]/g, '')}!</strong> Your inquiry details are ready. Send them directly to Anurag Construction right now via WhatsApp or Email:
          <div class="form-feedback__actions">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--accent btn--sm">Send via WhatsApp</a>
            <a href="${mailUrl}" class="btn btn--outline-navy btn--sm">Send via Email</a>
          </div>
        `;
        feedback.classList.add('is-visible');
      }

      form.reset();
      showToast('Inquiry ready — send via WhatsApp or Email!');
    });
  });
})();
