/* =========================================
   NAVIGATION
========================================= */
const navMenu   = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navLinks  = document.querySelectorAll('.nav__link');
const mobileNavQuery = window.matchMedia('(max-width: 767px)');

function setMenuState(isOpen) {
  if (!navMenu) return;

  const shouldOpen = mobileNavQuery.matches && isOpen;

  navMenu.classList.toggle('show', shouldOpen);
  navMenu.setAttribute('aria-hidden', String(!shouldOpen));

  document.body.classList.toggle('nav-open', shouldOpen);
  document.body.style.overflow = shouldOpen ? 'hidden' : '';

  if (navToggle) {
    navToggle.setAttribute('aria-expanded', String(shouldOpen));
    const lang = document.documentElement.lang || 'en';
    const i18n = {
      en: { openMenu: 'Open menu', closeMenu: 'Close menu', seeMore: 'Learn more', seeLess: 'See less' },
      fr: { openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', seeMore: 'En savoir plus', seeLess: 'Voir moins' },
      ar: { openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', seeMore: 'اقرأ المزيد', seeLess: 'اقرأ أقل' },
      es: { openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', seeMore: 'Leer más', seeLess: 'Ver menos' },
      de: { openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', seeMore: 'Mehr anzeigen', seeLess: 'Weniger anzeigen' }
    };
    navToggle.setAttribute('aria-label', shouldOpen ? i18n[lang].closeMenu : i18n[lang].openMenu);
    const icon = navToggle.querySelector('i');
    if (icon) icon.className = shouldOpen ? 'bx bx-x' : 'bx bx-menu';
  }
}

function syncMenuForViewport() {
  if (!navMenu) return;

  if (!mobileNavQuery.matches) {
    navMenu.classList.remove('show');
    navMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('nav-open');
    document.body.style.overflow = '';

    if (navToggle) {
      navToggle.setAttribute('aria-expanded', 'false');
      const lang = document.documentElement.lang || 'en';
      const i18n = {
        en: { openMenu: 'Open menu', closeMenu: 'Close menu', seeMore: 'Learn more', seeLess: 'See less' },
        fr: { openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', seeMore: 'En savoir plus', seeLess: 'Voir moins' },
        ar: { openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', seeMore: 'اقرأ المزيد', seeLess: 'اقرأ أقل' },
        es: { openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', seeMore: 'Leer más', seeLess: 'Ver menos' },
        de: { openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', seeMore: 'Mehr anzeigen', seeLess: 'Weniger anzeigen' }
      };
      navToggle.setAttribute('aria-label', i18n[lang].openMenu);
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'bx bx-menu';
    }
    return;
  }

  navMenu.setAttribute('aria-hidden', String(!navMenu.classList.contains('show')));
}

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    setMenuState(!navMenu.classList.contains('show'));
  });

  document.addEventListener('click', (event) => {
    if (!mobileNavQuery.matches || !navMenu.classList.contains('show')) return;
    const target = event.target;
    if (target instanceof Node && !navMenu.contains(target) && !navToggle.contains(target)) {
      setMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('show')) {
      setMenuState(false);
    }
  });

  if (typeof mobileNavQuery.addEventListener === 'function') {
    mobileNavQuery.addEventListener('change', syncMenuForViewport);
  } else {
    mobileNavQuery.addListener(syncMenuForViewport);
  }

  window.addEventListener('resize', syncMenuForViewport, { passive: true });
  syncMenuForViewport();
}

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    setMenuState(false);
  });
});

/* =========================================
   SCROLL HEADER
========================================= */
const header = document.querySelector('.l-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scroll-header', window.scrollY > 60);
}, { passive: true });

/* =========================================
   SCROLL PROGRESS BAR
========================================= */
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop  = window.scrollY;
  const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
  const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = pct + '%';
}, { passive: true });

/* =========================================
   ACTIVE NAV LINK ON SCROLL
========================================= */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav__link[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active-link', scrollY >= top && scrollY < top + height);
    }
  });
}

window.addEventListener('scroll', updateActiveLink, { passive: true });

/* =========================================
   WORK EXPERIENCE TOGGLE
========================================= */
const toggleBtns = document.querySelectorAll('.work__toggle');

toggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const card        = btn.closest('.work__card');
    const description = card.querySelector('.work__description');
    const isOpen      = description.classList.contains('is-open');

    // Close all others
    document.querySelectorAll('.work__description.is-open').forEach(d => {
      d.classList.remove('is-open');
      const b = d.closest('.work__card').querySelector('.work__toggle');
      if (b) {
        b.classList.remove('active');
        const lang = document.documentElement.lang || 'en';
        const i18n = {
          en: { openMenu: 'Open menu', closeMenu: 'Close menu', seeMore: 'Learn more', seeLess: 'See less' },
          fr: { openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', seeMore: 'En savoir plus', seeLess: 'Voir moins' },
          ar: { openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', seeMore: 'اقرأ المزيد', seeLess: 'اقرأ أقل' },
          es: { openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', seeMore: 'Leer más', seeLess: 'Ver menos' },
          de: { openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', seeMore: 'Mehr anzeigen', seeLess: 'Weniger anzeigen' }
        };
        b.querySelector('span').textContent = i18n[lang].seeMore;
      }
    });

    // Toggle current
    if (!isOpen) {
      description.classList.add('is-open');
      btn.classList.add('active');
      const lang = document.documentElement.lang || 'en';
      const i18n = {
        en: { openMenu: 'Open menu', closeMenu: 'Close menu', seeMore: 'Learn more', seeLess: 'See less' },
        fr: { openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu', seeMore: 'En savoir plus', seeLess: 'Voir moins' },
        ar: { openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة', seeMore: 'اقرأ المزيد', seeLess: 'اقرأ أقل' },
        es: { openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', seeMore: 'Leer más', seeLess: 'Ver menos' },
        de: { openMenu: 'Menü öffnen', closeMenu: 'Menü schließen', seeMore: 'Mehr anzeigen', seeLess: 'Weniger anzeigen' }
      };
      btn.querySelector('span').textContent = i18n[lang].seeLess;
    }
  });
});

/* =========================================
   INTERSECTION OBSERVER - Work items
========================================= */
const workItems = document.querySelectorAll('.work__item');

const workObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 120);
      workObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

workItems.forEach(item => workObserver.observe(item));

/* =========================================
   SKILL BAR ANIMATION
========================================= */
const skillBars = document.querySelectorAll('.skills__bar-fill');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar   = entry.target;
      const width = bar.getAttribute('data-width') || '0';
      bar.style.width = width + '%';
      skillObserver.unobserve(bar);
    }
  });
}, { threshold: 0.3 });

skillBars.forEach(bar => skillObserver.observe(bar));

/* =========================================
   SCROLL REVEAL
========================================= */
if (typeof ScrollReveal !== 'undefined') {
  const sr = ScrollReveal({
    distance:   '36px',
    duration:   900,
    easing:     'cubic-bezier(0.23, 1, 0.32, 1)',
    reset:      false,
    viewFactor: 0.1,
  });

  sr.reveal('.section-title',            { origin: 'top',    delay: 50,  interval: 0   });
  sr.reveal('.about__header',            { origin: 'top',    delay: 100 });
  sr.reveal('.about__img-col',           { origin: 'left',   delay: 150 });
  sr.reveal('.about__bio',               { origin: 'right',  delay: 150 });
  sr.reveal('.about__achievement',       { origin: 'right',  delay: 100, interval: 100 });
  sr.reveal('.about__info-item',         { origin: 'bottom', delay: 80,  interval: 70  });
  sr.reveal('.about__lang-pill',         { origin: 'bottom', delay: 50,  interval: 60  });
  sr.reveal('.about__buttons',           { origin: 'bottom', delay: 200 });
  sr.reveal('.education__card',          { origin: 'bottom', delay: 100, interval: 150 });
  sr.reveal('.skills__card',             { origin: 'bottom', delay: 100, interval: 120 });
  sr.reveal('.contact__card',            { origin: 'bottom', delay: 100, interval: 130 });
}

/* =========================================
   DYNAMIC ENHANCEMENTS
========================================= */
(function () {
  const lang = document.documentElement.lang || 'en';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer   = window.matchMedia('(pointer: fine)').matches;

  /* ---------- 1. THEME TOGGLE (light / dark) ---------- */
  const THEME_KEY = 'portfolio-theme';
  const themeLabels = {
    en: { toDark: 'Switch to dark mode', toLight: 'Switch to light mode' },
    fr: { toDark: 'Passer en mode sombre', toLight: 'Passer en mode clair' },
    ar: { toDark: 'التبديل إلى الوضع الداكن', toLight: 'التبديل إلى الوضع الفاتح' },
    es: { toDark: 'Cambiar a modo oscuro', toLight: 'Cambiar a modo claro' },
    de: { toDark: 'Zum dunklen Modus wechseln', toLight: 'Zum hellen Modus wechseln' }
  };
  const tLabels = themeLabels[lang] || themeLabels.en;

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.querySelector('.nav__theme');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? tLabels.toLight : tLabels.toDark);
      const icon = btn.querySelector('i');
      if (icon) icon.className = theme === 'dark' ? 'bx bx-sun' : 'bx bx-moon';
    }
  }

  const langGroup = document.querySelector('.nav__lang-group');
  if (langGroup) {
    const themeBtn = document.createElement('button');
    themeBtn.type = 'button';
    themeBtn.className = 'nav__theme';
    themeBtn.innerHTML = "<i class='bx bx-moon'></i>";
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* private mode */ }
      applyTheme(next);
    });
    langGroup.insertBefore(themeBtn, langGroup.firstChild);
  }

  let savedTheme = null;
  try { savedTheme = localStorage.getItem(THEME_KEY); } catch (e) { /* private mode */ }
  applyTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));

  /* ---------- 2. AVAILABILITY BADGE (hero) ---------- */
  const greetingText = {
    en: 'Open to new opportunities',
    fr: 'Ouverte aux opportunités',
    ar: 'منفتحة على فرص جديدة',
    es: 'Abierta a nuevas oportunidades',
    de: 'Offen für neue Chancen'
  };
  const homeData = document.querySelector('.home__data');
  if (homeData && !homeData.querySelector('.home__greeting')) {
    const badge = document.createElement('span');
    badge.className = 'home__greeting';
    badge.innerHTML = '<span class="home__greeting-dot"></span>' + (greetingText[lang] || greetingText.en);
    homeData.insertBefore(badge, homeData.firstChild);
  }

  /* ---------- 3. TYPEWRITER (hero profession) ---------- */
  const typePhrases = {
    en: ['Six Sigma Black Belt', 'IATF 16949 Expert', 'Continuous Improvement Leader'],
    fr: ['Black Belt Six Sigma', 'Experte IATF 16949', 'Leader en amélioration continue'],
    ar: ['الحزام الأسود سيكس سيجما', 'خبيرة IATF 16949', 'قائدة التحسين المستمر'],
    es: ['Black Belt Six Sigma', 'Experta en IATF 16949', 'Líder de mejora continua'],
    de: ['Six Sigma Black Belt', 'IATF-16949-Expertin', 'Führung in kontinuierlicher Verbesserung']
  };

  const strongEl = document.querySelector('.home__profession strong');
  if (strongEl && !reducedMotion) {
    const base    = strongEl.textContent.trim();
    const phrases = [base].concat((typePhrases[lang] || typePhrases.en).filter(p => p !== base));

    strongEl.textContent = '';
    const textEl = document.createElement('span');
    textEl.className = 'typewriter-text';
    textEl.textContent = base;
    const caret = document.createElement('span');
    caret.className = 'typewriter-caret';
    caret.setAttribute('aria-hidden', 'true');
    strongEl.appendChild(textEl);
    strongEl.appendChild(caret);

    let phraseIndex = 0;
    let charIndex   = base.length;
    let deleting    = true;

    function typeTick() {
      const current = phrases[phraseIndex];
      if (deleting) {
        charIndex--;
        textEl.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(typeTick, 400);
        } else {
          setTimeout(typeTick, 35);
        }
      } else {
        charIndex++;
        textEl.textContent = phrases[phraseIndex].slice(0, charIndex);
        if (charIndex >= phrases[phraseIndex].length) {
          deleting = true;
          setTimeout(typeTick, 2400);
        } else {
          setTimeout(typeTick, 65);
        }
      }
    }
    setTimeout(typeTick, 2600);
  }

  /* ---------- 4. ANIMATED COUNTERS ---------- */
  function animateCounter(el) {
    const text  = el.textContent.trim();
    const match = text.match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = parseInt(match[1], 10);
    const suffix = match[2] || '';
    if (reducedMotion || target <= 0) return;

    const duration = 1400;
    const start = performance.now();
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    el.textContent = '0' + suffix;
    requestAnimationFrame(frame);
  }

  const counterEls = document.querySelectorAll('.home__stat-num, .about__stat-num');
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterEls.forEach(el => counterObserver.observe(el));
  }

  /* ---------- 5. 3D TILT (hero image) ---------- */
  const heroFrame = document.querySelector('.home__img-frame');
  if (heroFrame && finePointer && !reducedMotion) {
    const MAX_TILT = 8;
    heroFrame.style.transition = 'transform 0.25s ease-out';
    heroFrame.style.willChange = 'transform';

    heroFrame.addEventListener('mousemove', (e) => {
      const rect = heroFrame.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width  - 0.5;
      const py = (e.clientY - rect.top)  / rect.height - 0.5;
      heroFrame.style.transform =
        'perspective(900px) rotateY(' + (px * MAX_TILT).toFixed(2) + 'deg)' +
        ' rotateX(' + (-py * MAX_TILT).toFixed(2) + 'deg)';
    });

    heroFrame.addEventListener('mouseleave', () => {
      heroFrame.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  }

  /* ---------- 6. SPOTLIGHT CARDS ---------- */
  if (finePointer) {
    document.querySelectorAll('.work__card, .skills__card, .education__card, .contact__card')
      .forEach(card => {
        const glow = document.createElement('span');
        glow.className = 'card-spotlight';
        glow.setAttribute('aria-hidden', 'true');
        card.appendChild(glow);

        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          glow.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
          glow.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        });
      });
  }

  /* ---------- 7. BUTTON RIPPLE ---------- */
  document.querySelectorAll('.button, .work__toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (reducedMotion) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width  = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top  = (e.clientY - rect.top  - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ---------- 8. BACK TO TOP ---------- */
  const topLabels = {
    en: 'Back to top', fr: 'Retour en haut', ar: 'العودة إلى الأعلى',
    es: 'Volver arriba', de: 'Nach oben'
  };
  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', topLabels[lang] || topLabels.en);
  topBtn.innerHTML = "<i class='bx bx-chevron-up'></i>";
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('visible', window.scrollY > 600);
  }, { passive: true });
})();
