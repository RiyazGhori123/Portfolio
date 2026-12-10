document.documentElement.classList.remove('no-js');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Typing effect ---------- */
(() => {
  const el = document.getElementById('typed');
  if (!el) return;
  const phrases = [
    'production-grade RAG platforms',
    'multi-agent AI systems',
    'full-stack apps with React & Angular',
    'scalable FastAPI backends',
    'Databricks data pipelines'
  ];
  if (prefersReducedMotion) { el.textContent = phrases[0]; return; }

  let p = 0, i = phrases[0].length, deleting = true;
  const tick = () => {
    const word = phrases[p];
    i += deleting ? -1 : 1;
    el.textContent = word.slice(0, i);
    let delay = deleting ? 35 : 70;
    if (!deleting && i === word.length) { deleting = true; delay = 2000; }
    else if (deleting && i === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 350; }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
})();

/* ---------- Header: sticky style, active link, mobile menu ---------- */
const header = document.getElementById('header');
const toTop = document.getElementById('to-top');
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

const closeMenu = () => {
  navLinks.classList.remove('open');
  header.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelector('i').className = 'bx bx-menu';
};

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  header.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('i').className = open ? 'bx bx-x' : 'bx bx-menu';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 20);
  toTop.classList.toggle('show', y > 600);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Highlight the nav link of the section currently in view
const navAnchors = [...navLinks.querySelectorAll('a')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => sectionObserver.observe(s));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ---------- Project filter ---------- */
(() => {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    buttons.forEach(b => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    cards.forEach(card => {
      const match = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.classList.toggle('is-hidden', !match);
      card.classList.remove('fade-in');
      if (match) { void card.offsetWidth; card.classList.add('fade-in'); }
    });
  }));
})();

/* ---------- Copy email ---------- */
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const icon = btn.querySelector('i');
      icon.className = 'bx bx-check';
      setTimeout(() => { icon.className = 'bx bx-copy'; }, 1600);
    } catch { /* clipboard unavailable */ }
  });
});

/* ---------- Contact form (opens mail client) ---------- */
(() => {
  const form = document.getElementById('contact-form');
  const note = document.getElementById('form-note');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      const ok = input.value.trim() !== '' && input.checkValidity();
      input.closest('.field').classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      note.textContent = 'Please fill in your name, a valid email and a message.';
      note.className = 'form-note error';
      return;
    }
    const { name, email, subject, message } = Object.fromEntries(new FormData(form));
    const mailSubject = subject.trim() || `Portfolio enquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    window.location.href = `mailto:riyazghori124@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Opening your email app…';
    note.className = 'form-note ok';
  });

  form.addEventListener('input', e => {
    const field = e.target.closest('.field');
    if (field) field.classList.remove('invalid');
  });
})();

/* ---------- Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
