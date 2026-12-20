// Shaikh's Place: today's row, open badge and the live sign, in New York time.
// Hours: open 24 hours, every day (Google Maps, 2026-12-20).
(function () {
  var parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', weekday: 'short', hour: 'numeric', minute: '2-digit', hour12: true
  }).formatToParts(new Date());
  var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
  var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  var today = days[get('weekday')];

  var row = document.querySelector('[data-hours] tr[data-day="' + today + '"]');
  if (row) row.classList.add('is-today');

  // Open every hour of every day, so the badge is always "Open now".
  var open = true;
  ['sign-badge', 'hours-badge'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.textContent = open ? 'Open now' : 'Closed now';
    el.className = 'badge ' + (open ? 'badge--open' : 'badge--closed');
  });

  var time = document.getElementById('sign-time');
  var note = document.getElementById('sign-note');
  if (time) time.textContent = get('hour') + ':' + get('minute') + ' ' + get('dayPeriod').toLowerCase();
  if (note) note.textContent = 'That is New York time. We are open, like every hour of every day.';
})();

// Motion pieces: number odometer, the "Build your order" stack, and the hero pastry trail.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Number odometer: each digit rolls up to its value once, when it comes into view.
  var odos = Array.prototype.slice.call(document.querySelectorAll('[data-odo]'));
  if (!reduce && 'IntersectionObserver' in window) {
    odos.forEach(function (el) {
      var text = el.textContent;
      el.setAttribute('aria-label', text);
      el.textContent = '';
      text.split('').forEach(function (ch, i) {
        if (/\d/.test(ch)) {
          var col = document.createElement('span');
          col.className = 'odo__col';
          col.setAttribute('aria-hidden', 'true');
          var strip = document.createElement('span');
          strip.className = 'odo__strip';
          strip.style.setProperty('--d', ch);
          strip.style.transitionDelay = (i * 90) + 'ms';
          for (var n = 0; n <= 9; n++) { var s = document.createElement('span'); s.textContent = n; strip.appendChild(s); }
          col.appendChild(strip);
          el.appendChild(col);
        } else {
          var c = document.createElement('span');
          c.setAttribute('aria-hidden', 'true');
          c.textContent = ch;
          el.appendChild(c);
        }
      });
    });
    var odoIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-on');
        odoIO.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    odos.forEach(function (el) { odoIO.observe(el); });
  }

  // Build your order: layers drop in by step. Without JS or with reduced motion
  // the full stack shows. Desktop follows the scroll; small screens tap Back / Next.
  var stk = document.querySelector('.stk');
  if (stk) {
    var steps = Array.prototype.slice.call(stk.querySelectorAll('.stk__step'));
    var layers = Array.prototype.slice.call(stk.querySelectorAll('.stk__layer'));
    var count = stk.querySelector('.stk__count');
    var next = stk.querySelector('.stk__next');
    var back = stk.querySelector('.stk__back');
    var toggle = stk.querySelector('.stk__toggle');
    var MAX = 4;
    var current = MAX;

    function show(n) {
      current = Math.max(1, Math.min(MAX, n));
      layers.forEach(function (l) { l.classList.toggle('is-on', +l.getAttribute('data-layer') <= current); });
      steps.forEach(function (s) { s.classList.toggle('is-active', +s.getAttribute('data-step') === current); });
      stk.classList.toggle('is-done', current === MAX);
      if (count) count.textContent = 'Layer ' + current + ' of ' + MAX;
      if (next) next.textContent = current === MAX ? 'Start over' : 'Next layer';
      if (back) back.disabled = current === 1;
    }

    toggle.hidden = false;
    toggle.querySelectorAll('.stk__mode').forEach(function (b) {
      b.addEventListener('click', function () {
        var mode = b.getAttribute('data-mode');
        stk.setAttribute('data-mode', mode);
        toggle.querySelectorAll('.stk__mode').forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        if (stk.classList.contains('is-staged')) { var keep = current; show(1); setTimeout(function () { show(keep); }, 60); }
      });
    });

    if (!reduce) {
      stk.classList.add('is-staged');
      stk.querySelector('.stk__controls').hidden = false;
      next.addEventListener('click', function () { show(current === MAX ? 1 : current + 1); });
      back.addEventListener('click', function () { show(current - 1); });

      var wide = window.matchMedia('(min-width: 60rem)');
      if (wide.matches && 'IntersectionObserver' in window) {
        show(1);
        var stepIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { if (e.isIntersecting) show(+e.target.getAttribute('data-step')); });
        }, { rootMargin: '-45% 0px -45% 0px' });
        steps.forEach(function (s) { stepIO.observe(s); });
      } else {
        show(MAX);
      }
    }
  }

  // Hero pastry trail: desktop with a mouse only, small illustrated pastries.
  var hero = document.querySelector('.hero');
  var trail = hero && hero.querySelector('.trail');
  if (trail && !reduce && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 60rem)').matches) {
    var shapes = [
      '<svg viewBox="0 0 56 56"><circle class="tr-crust" cx="28" cy="28" r="22"/><circle class="tr-hole" cx="28" cy="28" r="7"/><g class="tr-seed"><ellipse cx="18" cy="18" rx="2.4" ry="1.3"/><ellipse cx="36" cy="16" rx="2.4" ry="1.3"/><ellipse cx="40" cy="34" rx="2.4" ry="1.3"/><ellipse cx="20" cy="38" rx="2.4" ry="1.3"/></g></svg>',
      '<svg viewBox="0 0 56 56"><circle class="tr-fried" cx="28" cy="28" r="22"/><path class="tr-glaze" d="M10 26 C10 14 20 8 28 8 C38 8 46 14 46 26 C46 32 42 34 40 32 C38 38 34 38 33 34 C28 36 22 36 20 33 C18 36 14 36 14 31 C11 30 10 28 10 26 Z"/><circle class="tr-hole" cx="28" cy="27" r="7"/></svg>',
      '<svg viewBox="0 0 56 56"><path class="tr-crust" d="M6 38 C10 22 22 12 28 12 C34 12 46 22 50 38 C44 34 40 36 38 40 C34 34 22 34 18 40 C16 36 12 34 6 38 Z"/><path class="tr-line" d="M22 16 L26 34 M34 16 L30 34"/></svg>'
    ];
    var lastX = -999, lastY = -999, k = 0;
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      if (Math.hypot(x - lastX, y - lastY) < 90) return;
      lastX = x; lastY = y;
      if (trail.childElementCount > 8) trail.firstElementChild.remove();
      var d = document.createElement('span');
      d.className = 'trail__item';
      d.innerHTML = shapes[k++ % shapes.length];
      d.style.transform = 'translate(' + (x - 28) + 'px,' + (y - 28) + 'px) rotate(' + (Math.random() * 60 - 30) + 'deg)';
      d.addEventListener('animationend', function () { d.remove(); }, { once: true });
      trail.appendChild(d);
    });
  }
})();
