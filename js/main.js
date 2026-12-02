// DreamKey Builders — "The Key". One script for every page; each block runs only where its
// markup exists.
// Home: a brass key floats before the front door; scrolling flies it into the lock, the lock
// turns, light spills through the seam and the doors open onto "Welcome home". Then key tags,
// a blueprint that becomes the finished home along a key-shaped timeline, doors that open,
// and client stories.
// Inner pages: a framed door in the hero swings open on arrival; doors open as you reach them.

const { gsap, ScrollTrigger, Lenis } = window;
gsap.registerPlugin(ScrollTrigger);

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (v, a, b) => clamp((v - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (reduced) root.classList.add('no-motion');
const stage = $('[data-stage]');
if (stage && 'scrollRestoration' in history && !location.hash) { history.scrollRestoration = 'manual'; scrollTo(0, 0); }

/* ---------------- smooth scroll ---------------- */
let lenis = null;
if (!reduced && Lenis) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const nav = $('[data-nav]');

/* =========================================================================
   HOME HERO: unlock the front door
   ========================================================================= */
let key = null;
let layoutHero = () => {};
if (stage) {
  const doorL = $('.door--l'), doorR = $('.door--r');
  const lock = $('.lock'), slot = $('.lock__slot'), glow = $('.lock__glow');
  const seam = $('.seam');
  const roomImg = $('.hero__room img');
  const copy = $('.hero__copy');
  const hint = $('.hero__hint'), badges = $('.hero__badges');
  const welcome = $('.welcome');
  const shade = $('.hero__shade');
  doorR.appendChild(lock); // the lock swings open with the right-hand door

  try {
    const { createKey } = await import('./key.js');
    key = createKey($('#key'), { reduced });
  } catch (err) { console.warn('3D key unavailable:', err); }

  layoutHero = () => {
    const w = stage.clientWidth, h = stage.clientHeight, narrow = w < 900;
    const pull = $('.door__pull', doorR).getBoundingClientRect(), d = doorR.getBoundingClientRect();
    const lx = pull.left + pull.width / 2 - d.left, ly = pull.top - d.top - 62;
    gsap.set(lock, { left: lx, top: ly });
    key?.setTarget((d.left + lx) / w, (d.top + ly) / h, narrow ? 0.1 : 0.12);
    key?.setRest(narrow ? 0.5 : 0.74, narrow ? 0.73 : 0.5, narrow ? 0.34 : 0.66);
  };

  let heroP = 0;
  const renderHero = (p) => {
    heroP = p;
    key?.setProgress(seg(p, 0.03, 0.3));
    key?.setActive(p < 0.32);
    gsap.set(slot, { rotation: ease(seg(p, 0.3, 0.37)) * 90 });
    gsap.set(glow, { opacity: Math.sin(Math.PI * seg(p, 0.29, 0.44)) });
    const open = ease(seg(p, 0.38, 0.72));
    gsap.set(doorL, { rotationY: -86 * open, opacity: 1 - seg(open, 0.88, 1) });
    gsap.set(doorR, { rotationY: 86 * open, opacity: 1 - seg(open, 0.88, 1) });
    gsap.set(seam, { opacity: seg(p, 0.33, 0.4) * (1 - seg(p, 0.5, 0.62)) });
    gsap.set(roomImg, { scale: 1.22 - 0.22 * ease(seg(p, 0.36, 0.95)) });
    gsap.set(copy, { opacity: 1 - seg(p, 0.04, 0.2), y: -50 * seg(p, 0.04, 0.22) });
    gsap.set([hint, badges], { opacity: 1 - seg(p, 0, 0.05) });
    const wo = seg(p, 0.74, 0.86);
    gsap.set(welcome, { opacity: wo, y: (1 - wo) * 30, visibility: wo > 0.01 ? 'visible' : 'hidden' });
    gsap.set(shade, { opacity: seg(p, 0.66, 0.84) });
  };
  layoutHero();
  renderHero(0);
  new ResizeObserver(() => { layoutHero(); renderHero(heroP); }).observe(stage);
  if (!reduced) ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => renderHero(s.progress) });
  ScrollTrigger.create({ trigger: '.hero', start: 'bottom 84px', end: 'max', onToggle: (s) => nav.classList.toggle('is-solid', s.isActive) });
  if (new URLSearchParams(location.search).has('debug')) window.__dk = { lenis, key, renderHero, ScrollTrigger };
} else {
  // inner pages: the header turns solid as soon as the page moves
  const solid = () => nav.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', solid, { passive: true });
  solid();
}

/* ---------------- intro ---------------- */
const loader = $('.loader');
const lines = $$('.hero__title .ln > span');
const enters = $$('.hero [data-enter]');
const pheroBits = $$('.phero .crumbs, .phero h1, .phero .lead, .phero .hero__actions');
if (!reduced) {
  gsap.set(lines, { yPercent: 110 });
  gsap.set(enters, { opacity: 0, y: 14 });
  if (stage) gsap.set('#key', { opacity: 0 });
  gsap.set(pheroBits, { opacity: 0, y: 24 });
}
function intro() {
  if (reduced) { loader?.classList.add('is-done'); return; }
  const tl = gsap.timeline();
  if (loader) tl.to(loader, { opacity: 0, duration: 0.8, ease: 'power2.out', onComplete: () => loader.classList.add('is-done') });
  tl.to(lines, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.1 }, 0.2)
    .to(enters, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08 }, 0.55)
    .to(pheroBits, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, 0.05);
  if (stage) tl.fromTo('#key', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'expo.out' }, 0.4);
}
Promise.race([
  Promise.all([document.fonts ? document.fonts.ready : null, key ? key.ready : null]),
  new Promise((r) => setTimeout(r, stage ? 2800 : 1200)),
]).then(intro);

/* =========================================================================
   KEY TAGS drop onto the rail and settle
   ========================================================================= */
if (!reduced && finePointer) {
  $$('.rack').forEach((rack) => {
    gsap.from($$('.ktag', rack), {
      y: -140, rotation: (i) => [-9, 7, -6, 10, -8][i % 5], opacity: 0, duration: 1.8, ease: 'elastic.out(1, 0.45)', stagger: 0.09,
      scrollTrigger: { trigger: rack, start: 'top 80%', once: true },
    });
  });
}

/* =========================================================================
   HOME PROCESS: blueprint → photograph, the key's teeth mark each step
   ========================================================================= */
if ($('#sketch')) {
  const STEPS = [
    ['Design & planning', 'We draw your home around your lot, your lifestyle and your budget, then turn the sketch into plans ready for permits.'],
    ['Foundation & framing', "The slab goes down, then walls and floors rise true and square, built for Florida's wind and weather."],
    ['Roof, siding & windows', 'Hurricane-rated roofing, energy-efficient siding and impact-rated windows close the house in.'],
    ['Keys in hand', 'Lanai, deck and landscaping finished, the final walkthrough done, and the key is yours.'],
  ];
  const STAGES = [0, 0.3, 0.56, 0.8, 1.0001];
  const TAGS = ['Blueprint', 'Structure', 'Exterior', 'Finished'];
  const TEETH_X = [250, 480, 710, 930];
  const stepTitle = $('[data-step-title]'), stepText = $('[data-step-text]'), ptag = $('.process__tag');
  const teeth = $$('.keyline .tooth'), labels = $$('.keyline__labels span'), fill = $('.keyline__fill');
  let sketch = null;
  try {
    const { createSketch } = await import('./sketch.js');
    sketch = createSketch($('#sketch'), 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1800&q=85');
  } catch (err) { console.warn('Sketch effect unavailable:', err); }
  if (!sketch) root.classList.add('no-webgl');
  sketch?.ready.catch(() => root.classList.add('no-webgl'));

  let activeStep = -1;
  const setProcess = (p) => {
    sketch?.setProgress(p);
    const i = Math.max(0, STAGES.findIndex((s, k) => p >= s && p < STAGES[k + 1]));
    if (i !== activeStep) {
      activeStep = i;
      stepTitle.textContent = STEPS[i][0];
      stepText.textContent = STEPS[i][1];
      ptag.textContent = TAGS[i];
      gsap.fromTo([stepTitle, stepText], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.05 });
    }
    teeth.forEach((t, k) => t.classList.toggle('is-on', k <= i));
    labels.forEach((l, k) => l.classList.toggle('is-on', k === i));
    const x = i < 3 ? TEETH_X[i] + (TEETH_X[i + 1] - TEETH_X[i]) * seg(p, STAGES[i], STAGES[i + 1]) : TEETH_X[3] + 38 * seg(p, 0.8, 1);
    fill.style.strokeDashoffset = (1 - (x - 84) / 884).toFixed(4);
  };
  if (reduced) setProcess(1);
  else {
    ScrollTrigger.create({ trigger: '.process', start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => setProcess(s.progress) });
    setProcess(0);
  }
}

/* =========================================================================
   DOORS
   ========================================================================= */
// page heroes: the framed door swings open on arrival
$$('.phero [data-door-open]').forEach((d) => setTimeout(() => d.classList.add('is-open'), reduced ? 0 : 900));
// service rows: each door opens as you reach it
$$('.srows [data-door-open]').forEach((d) => ScrollTrigger.create({ trigger: d, start: 'top 72%', once: true, onEnter: () => d.classList.add('is-open') }));
// "why" galleries: ajar on desktop (hover opens), open on touch screens
$$('.dgal .dgal__item').forEach((item, i) => {
  ScrollTrigger.create({
    trigger: item, start: 'top 70%', once: true,
    onEnter: () => gsap.delayedCall(i * 0.18, () => item.classList.add(finePointer ? 'is-ajar' : 'is-open')),
  });
});
const ajarStyle = document.createElement('style');
ajarStyle.textContent = '.dgal__item.is-ajar:not(:hover):not(:focus-within) .dgal__door { transform: rotateY(-16deg); }';
document.head.appendChild(ajarStyle);

/* =========================================================================
   REVIEWS: one story at a time
   ========================================================================= */
const quotes = $$('.quote');
const qCount = $('[data-q-count]');
let qi = 0;
$$('[data-q]').forEach((b) => b.addEventListener('click', () => {
  quotes[qi].classList.remove('is-on');
  qi = (qi + Number(b.dataset.q) + quotes.length) % quotes.length;
  quotes[qi].classList.add('is-on');
  qCount.textContent = `${String(qi + 1).padStart(2, '0')} / ${String(quotes.length).padStart(2, '0')}`;
}));

/* ---------------- reveals & drift ---------------- */
if (!reduced) {
  $$('.services__head, .why__head, .area__head, .reviews__head, .features__head, .cta-band__inner, [data-rise]').forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } }));
  $$('.towns, .fgrid, .checklist, .cinfo__grid').forEach((group) => gsap.from(group.children, { y: 24, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.05, scrollTrigger: { trigger: group, start: 'top 88%', once: true } }));
  $$('[data-drift]').forEach((img) => gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
}
addEventListener('load', () => { layoutHero(); ScrollTrigger.refresh(); });

/* =========================================================================
   LINKS, MENU, FORM
   ========================================================================= */
const form = $('#estimate-form');
// same-page links (#estimate, or /#process while on the home page) scroll smoothly
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a || a.classList.contains('skip') || a.target) return;
  const url = new URL(a.getAttribute('href'), location.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
  const el = $(url.hash);
  if (!el) return;
  e.preventDefault();
  if (form && a.dataset.service) form.elements.service.value = a.dataset.service;
  if (form && a.dataset.town) form.elements.town.value = a.dataset.town;
  closeMenu();
  if (lenis) lenis.scrollTo(el, { duration: 1.6, offset: -70 });
  else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
});

const toggle = $('.nav__toggle'), menu = $('#menu');
function closeMenu() {
  if (menu.hidden) return;
  menu.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open menu');
  lenis?.start();
}
toggle.addEventListener('click', () => {
  const open = menu.hidden;
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  if (open) lenis?.stop(); else lenis?.start();
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

if (form) {
  // a service or town in the address (/contact/?service=Roofing) pre-selects it
  const q = new URLSearchParams(location.search);
  if (q.get('service')) form.elements.service.value = q.get('service');
  if (q.get('town')) form.elements.town.value = q.get('town');
  const status = $('#form-status');
  const check = (name, valid) => {
    const input = form.elements[name];
    input.setAttribute('aria-invalid', String(!valid));
    if (valid) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', 'e-' + name);
    $('#e-' + name).hidden = valid;
    return valid;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = form.elements;
    const name = f.name.value.trim(), phone = f.phone.value.trim(), email = f.email.value.trim();
    const okName = check('name', name.length > 1);
    const okPhone = check('phone', phone.replace(/\D/g, '').length >= 7);
    const okEmail = check('email', !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    if (!(okName && okPhone && okEmail)) { form.querySelector('[aria-invalid="true"]').focus(); return; }
    const service = f.service.value, town = f.town.value, msg = f.message.value.trim();
    const subject = `Estimate request: ${service} in ${town}`;
    const text = [`Name: ${name}`, `Phone: ${phone}`, email && `Email: ${email}`, `Project: ${service}`, `Town: ${town}`, msg && `\n${msg}`].filter(Boolean).join('\n');
    location.href = `mailto:Sales@dreamkeybuilders.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    status.textContent = 'Your email app should now be open with your request ready to send. Prefer to talk? Call 623-414-5128.';
    status.classList.add('is-sent');
  });
  ['name', 'phone', 'email'].forEach((n) => form.elements[n].addEventListener('input', () => {
    if (form.elements[n].getAttribute('aria-invalid') === 'true') check(n, true);
  }));
}
