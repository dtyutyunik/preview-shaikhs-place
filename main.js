// Shaikh's Donut Shoppe concept preview. Plain ES module, no build step.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const touch = matchMedia('(hover: none), (max-width: 860px)').matches;
const NY = 'America/New_York';

/* ---------- live clock (Brooklyn time) ---------- */
const fmtTime = new Intl.DateTimeFormat('en-US', { timeZone: NY, hour: 'numeric', minute: '2-digit' });
const fmtHour = new Intl.DateTimeFormat('en-US', { timeZone: NY, hour: 'numeric', hourCycle: 'h23' });
function tick() {
  const now = new Date();
  const t = fmtTime.format(now);
  document.querySelectorAll('[data-clock]').forEach(el => { el.textContent = `Open now. It's ${t} in Brooklyn.`; });
  document.querySelectorAll('[data-clock-long]').forEach(el => { el.textContent = `It's ${t} on Avenue U, and the shop is open. Open 24 hours, every day.`; });
  drawDial(parseInt(fmtHour.format(now), 10) % 24);
}

/* ---------- 24-hour neon dial ---------- */
const dial = document.querySelector('[data-dial]');
function drawDial(hour) {
  if (!dial) return;
  const cx = 100, cy = 100, r = 80, gap = 0.35;
  const arc = (a0, a1) => {
    const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  };
  let s = '<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
  for (let h = 0; h < 24; h++) {
    s += `<path class="seg${h === hour ? ' now' : ''}" d="${arc(h * 15 + gap, (h + 1) * 15 - gap)}"/>`;
  }
  const now = new Date();
  const mins = parseInt(new Intl.DateTimeFormat('en-US', { timeZone: NY, minute: 'numeric' }).format(now), 10) || 0;
  const ang = (hour + mins / 60) * 15 * Math.PI / 180;
  const hx = cx + 66 * Math.sin(ang), hy = cy - 66 * Math.cos(ang);
  s += `<circle class="pin" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4"/>`;
  [['12a', 0], ['6a', 90], ['12p', 180], ['6p', 270]].forEach(([l, a]) => {
    const x = cx + 104 * Math.sin(a * Math.PI / 180), y = cy - 104 * Math.cos(a * Math.PI / 180);
    s += `<text class="tick" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${l}</text>`;
  });
  dial.innerHTML = s;
}
tick();
setInterval(tick, 30000);

/* ---------- pick a dozen ---------- */
// Example names only, picked from what the photos show. Not the shop's menu.
const DONUTS = [
  { id: 'rainbow', name: 'Rainbow sprinkle', w: 320, h: 311, c: '#F4A7B9' },
  { id: 'chocolate', name: 'Chocolate glazed', w: 291, h: 320, c: '#9ED9B6' },
  { id: 'pink', name: 'Pink sprinkle', w: 320, h: 286, c: '#FFD36E' },
  { id: 'glazed', name: 'Glazed', w: 320, h: 262, c: '#9FD3F2' },
  { id: 'sugar-ring', name: 'Powdered ring', w: 320, h: 309, c: '#9ED9B6' },
  { id: 'cinnamon', name: 'Cinnamon sugar', w: 320, h: 317, c: '#F4A7B9' },
  { id: 'caramel', name: 'Caramel drizzle', w: 320, h: 291, c: '#9FD3F2' },
  { id: 'powdered', name: 'Sugar dusted', w: 285, h: 320, c: '#FFD36E' },
];
const src = d => `assets/donuts/${d.id}.webp`;
const caseEl = document.querySelector('[data-case]');
const tray = document.querySelector('[data-tray]');
const boxEl = document.querySelector('[data-box]');
const countEl = document.querySelector('[data-count]');
const summaryEl = document.querySelector('[data-summary]');
const box = new Array(12).fill(null);

DONUTS.forEach((d, i) => {
  const li = document.createElement('li');
  li.className = 'case__item';
  li.innerHTML = `<button type="button" class="pick" aria-label="Add ${d.name} to the box">
      <img src="${src(d)}" width="${d.w}" height="${d.h}" alt="" loading="lazy">
      <span class="pick__card" style="--c:${d.c};--r:${(i % 3 - 1) * 1.6}deg">${d.name}</span>
    </button>`;
  li.querySelector('button').addEventListener('click', e => add(d, e.currentTarget.querySelector('img')));
  caseEl.appendChild(li);
});
for (let i = 0; i < 12; i++) {
  const li = document.createElement('li');
  li.className = 'slot';
  li.dataset.n = i + 1;
  tray.appendChild(li);
}
const slots = [...tray.children];

function render() {
  const n = box.filter(Boolean).length;
  countEl.textContent = n;
  boxEl.classList.toggle('is-full', n === 12);
  if (n === 0) summaryEl.textContent = 'Your order shows up here, ready to read out on the phone.';
  else {
    const tally = {};
    box.forEach(d => { if (d) tally[d.name] = (tally[d.name] || 0) + 1; });
    const list = Object.entries(tally).map(([k, v]) => `${v} ${k.toLowerCase()}`).join(', ');
    summaryEl.textContent = n === 12 ? `Read this out on the phone: ${list}.` : `So far: ${list}. ${12 - n} to go.`;
  }
}

function fill(i, d) {
  box[i] = d;
  const slot = slots[i];
  slot.classList.add('is-filled');
  const r = Math.round(Math.random() * 40 - 20);
  slot.innerHTML = `<button type="button" aria-label="Take ${d.name} out of the box"><img src="${src(d)}" alt="" style="--r:${r}deg"></button>`;
  slot.querySelector('button').addEventListener('click', () => remove(i));
  if (!reduce) slot.querySelector('img').animate(
    [{ transform: `rotate(${r - 40}deg) scale(1.2)` }, { transform: `rotate(${r}deg) scale(.92)` }, { transform: `rotate(${r}deg) scale(1)` }],
    { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

function remove(i) {
  box[i] = null;
  slots[i].classList.remove('is-filled');
  slots[i].innerHTML = '';
  render();
}

function add(d, fromImg) {
  const i = box.indexOf(null);
  if (i === -1) {
    boxEl.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 260 });
    return;
  }
  box[i] = d; // reserve the slot now so quick taps fill in order
  render();
  const slot = slots[i];
  if (reduce || !fromImg) { fill(i, d); render(); return; }
  const a = fromImg.getBoundingClientRect();
  const b = slot.getBoundingClientRect();
  const fly = new Image();
  fly.src = src(d);
  fly.className = 'flyer';
  Object.assign(fly.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.appendChild(fly);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const s = b.width / a.width;
  const lift = Math.min(-80, dy * .25 - 120);
  fly.animate([
    { transform: 'translate(0,0) rotate(0) scale(1)' },
    { transform: `translate(${dx * .5}px, ${dy * .5 + lift}px) rotate(200deg) scale(${(1 + s) / 2 * 1.08})`, offset: .55 },
    { transform: `translate(${dx}px, ${dy}px) rotate(360deg) scale(${s})` },
  ], { duration: 620, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' });
  setTimeout(() => {
    fly.remove();
    if (box[i] === d) fill(i, d);
    render();
  }, 600);
}

document.querySelector('[data-empty]').addEventListener('click', () => { box.forEach((_, i) => remove(i)); });
document.querySelector('[data-surprise]').addEventListener('click', () => {
  const picks = [...caseEl.querySelectorAll('.pick img')];
  let k = 0;
  box.forEach((v, i) => {
    if (v) return;
    const j = Math.floor(Math.random() * DONUTS.length);
    setTimeout(() => add(DONUTS[j], picks[j]), reduce ? 0 : k++ * 90);
  });
});
render();

/* ---------- mobile call bar after the hero buttons leave view ---------- */
const bar = document.querySelector('.callbar');
const heroActions = document.querySelector('.hero__actions');
if (bar && heroActions && 'IntersectionObserver' in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroActions);
}

/* ---------- scroll motion: Lenis + GSAP ScrollTrigger, desktop only ---------- */
function load(url) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = url; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
}
async function motion() {
  await load('https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js');
  await load('https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js');
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);

  if (!touch) {
    await load('https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js');
    const lenis = new window.Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -90 }); }
    }));
  }

  gsap.to('.window__img', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.strip__img', { yPercent: -18 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.strip', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.pick', { y: 40, opacity: 0, duration: .6, stagger: .05, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.case', start: 'top 75%' } });
  gsap.from('.dial .seg', { opacity: 0, duration: .05, stagger: .04, scrollTrigger: { trigger: '.dial', start: 'top 80%' } });

  // marquee speeds up with scroll velocity
  const track = document.querySelector('.marquee__track');
  const anim = track && track.getAnimations()[0];
  if (anim) ScrollTrigger.create({ start: 0, end: 'max', onUpdate: self => { anim.playbackRate = 1 + Math.min(Math.abs(self.getVelocity()) / 400, 5); } });
  if (anim) gsap.ticker.add(() => { anim.playbackRate += (1 - anim.playbackRate) * .06; });
}
if (!reduce) motion().catch(() => { /* page works without motion */ });
