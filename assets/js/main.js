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
