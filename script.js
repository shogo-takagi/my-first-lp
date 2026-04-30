/* ============================
   Navigation: scroll state & mobile
============================ */
const nav = document.getElementById('nav');
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

navLinks.addEventListener('click', (e) => {
  if (e.target.classList.contains('nav__link')) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// Close drawer on outside click
document.addEventListener('click', (e) => {
  if (
    navLinks.classList.contains('open') &&
    !navLinks.contains(e.target) &&
    !burger.contains(e.target)
  ) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    document.body.style.overflow = '';
  }
});

/* ============================
   Smooth Scroll
============================ */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.getBoundingClientRect().height;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ============================
   Scroll Reveal (Intersection Observer)
============================ */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el, i) => {
  // Cascade delay for sibling cards
  if (el.closest('.menu__grid') || el.closest('.about__numbers') || el.closest('.access__detail')) {
    const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal') || c.classList.contains('menu-card') || c.classList.contains('access__item') || c.classList.contains('about__stat'));
    const idx = siblings.indexOf(el);
    if (idx > 0) el.style.transitionDelay = `${idx * 0.08}s`;
  }
  revealObserver.observe(el);
});

/* ============================
   Menu Tabs
============================ */
const tabs = document.querySelectorAll('.menu__tab');
const grids = document.querySelectorAll('.menu__grid');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    tabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');

    grids.forEach((grid) => {
      const isTarget = grid.id === `tab-${target}`;
      grid.classList.toggle('hidden', !isTarget);

      if (isTarget) {
        // Re-trigger reveal for newly shown cards
        grid.querySelectorAll('.menu-card').forEach((card, i) => {
          card.classList.remove('visible');
          card.style.transitionDelay = `${i * 0.07}s`;
          // Force reflow so transition fires
          void card.offsetHeight;
          requestAnimationFrame(() => card.classList.add('visible'));
        });
      }
    });
  });
});

/* ============================
   Contact Form Validation
============================ */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const messageEl = document.getElementById('contactMessage');
  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  [nameEl, emailEl, messageEl].forEach(el => el.classList.remove('error'));
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';

  let valid = true;

  if (!nameEl.value.trim()) {
    nameEl.classList.add('error');
    nameError.textContent = 'お名前を入力してください。';
    valid = false;
  }

  if (!emailEl.value.trim()) {
    emailEl.classList.add('error');
    emailError.textContent = 'メールアドレスを入力してください。';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim())) {
    emailEl.classList.add('error');
    emailError.textContent = '正しいメールアドレスの形式で入力してください。';
    valid = false;
  }

  if (!messageEl.value.trim()) {
    messageEl.classList.add('error');
    messageError.textContent = 'お問い合わせ内容を入力してください。';
    valid = false;
  }

  if (valid) {
    alert('送信しました');
    contactForm.reset();
  }
});

/* ============================
   Active nav link highlight on scroll
============================ */
const sections = document.querySelectorAll('section[id], .hero[id]');
const navItems = document.querySelectorAll('.nav__link');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navItems.forEach((link) => {
          link.style.color = link.getAttribute('href') === `#${id}`
            ? 'var(--cream)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => sectionObserver.observe(s));
