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
