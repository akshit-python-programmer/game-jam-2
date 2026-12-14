/* Game Jam 2.0: sprites, settings, live schedule, tabs, motion toggle */
(function () {
  'use strict';

  var C = window.JAM_CONFIG || {};
  var TBA = 'To be announced';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ------------------------------------------------------------------
     Pixel sprites: original art, one character per pixel.
     ------------------------------------------------------------------ */
  var PAL = {
    k: '#1E1A3C', w: '#FFFFFF', s: '#C9D4EE', y: '#FFC83D', o: '#FF8A3D',
    r: '#E0344F', d: '#B81E3B', g: '#3BBF6B', G: '#23864A', b: '#A8DBFF',
    B: '#3D7BFF', n: '#9A6237', N: '#7A4A28'
  };

  var SPRITES = {
    jar: [
      '....kkkkkkkk....',
      '...kyyyyyyyyk...',
      '...kyoyyoyyok...',
      '...kkkkkkkkkk...',
      '....kwsssssk....',
      '..kkwssssssskk..',
      '.kwwrrrrrrrrrrk.',
      '.kwrrrrrrrrrrrk.',
      '.kwryyyyyyyyrrk.',
      '.krryykyykyyrrk.',
      '.krryykyykyyrrk.',
      '.krryyykkyyyrrk.',
      '.krryyyyyyyyrrk.',
      '.krrrrrrrrrrrrk.',
      '.kdrrrrrrrrrrdk.',
      '.kddrrrrrrrrddk.',
      '..kddddddddddk..',
      '...kkkkkkkkkk...'
    ],
    island: [
      'kkkkkkkkkkkkkkkkkkkk',
      'kggggggggggggggggggk',
      'kgGggggGgggggGggggGk',
      'kGGGGGGGGGGGGGGGGGGk',
      '.knnnnNnnnnnnNnnnnk.',
      '..knnnnnnNnnnnnnnk..',
      '...kkNnnnnnnnNnkk...',
      '.....kknnnnnnkk.....',
      '.......kkkkkk.......'
    ],
    cloud: [
      '......wwww......',
      '....wwwwwwww....',
      '..wwwwwwwwwwww..',
      'wwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwww'
    ],
    chip: [
      '..k.k.k.k..',
      '.kkkkkkkkk.',
      '.kBBBBBBBk.',
      'kkBwwBBBBkk',
      '.kBwBBBBBk.',
      'kkBBByyBBkk',
      '.kBBByyBBk.',
      'kkBBBBBBBkk',
      '.kBBBBBBBk.',
      '.kkkkkkkkk.',
      '..k.k.k.k..'
    ],
    envelope: [
      'kkkkkkkkkkkk',
      'kkwwwwwwwwkk',
      'kwkwwwwwwkwk',
      'kwwkwwwwkwwk',
      'kwwwkrrkwwwk',
      'kwwwrrrrwwwk',
      'kwwwwrrwwwwk',
      'kwwwwwwwwwwk',
      'kkkkkkkkkkkk'
    ],
    scales: [
      '.....yy.....',
      'kkkkkkkkkkkk',
      '.k...kk...k.',
      '.k...kk...k.',
      'k.k..kk..k.k',
      'kyyk.kk.kyyk',
      '.kk..kk..kk.',
      '.....kk.....',
      '.....kk.....',
      '...kkkkkk...',
      '..koooooook.',
      '..kkkkkkkk..'
    ],
    flag: [
      'kkkkkkkk..',
      'kkrrrrrrk.',
      'kkrrwrrrrk',
      'kkrrrrrrk.',
      'kkkkkkkk..',
      'kk........',
      'kk........',
      'kk........',
      'kk........',
      'kkkk......'
    ],
    board: [
      'kkkkkkkkkkkk',
      'kGGGGGGGGGGk',
      'kGwwGGGGGGGk',
      'kGGGGwwwGGGk',
      'kGwwwGGGGGGk',
      'kGGGGGGGGGGk',
      'kkkkkkkkkkkk',
      '..k......k..',
      '.k........k.'
    ],
    bowl: [
      '...b..b.....',
      '....b..b....',
      '...b..b.....',
      'kkkkkkkkkkkk',
      'kooyyooyyook',
      '.krrrrrrrrk.',
      '.krrrrrrrrk.',
      '..krrrrrrk..',
      '...kkkkkk...'
    ],
    eye: [
      '....kkkk....',
      '..kkwwwwkk..',
      '.kwwwkkwwwk.',
      'kwwwkBBkwwwk',
      'kwwwkBBkwwwk',
      '.kwwwkkwwwk.',
      '..kkwwwwkk..',
      '....kkkk....'
    ],
    moon: [
      '...kkkk...',
      '.kkyyk....',
      '.kyyk.....',
      'kyyk......',
      'kyyk......',
      'kyyk......',
      'kyyyk....k',
      '.kyyykkkk.',
      '.kkyyyyyk.',
      '...kkkkk..'
    ],
    pad: [
      '..kkkkkkkkkk..',
      '.kBBBBBBBBBBk.',
      'kBBkBBBBBByBBk',
      'kBkkkBBBByByBk',
      'kBBkBBBBBByBBk',
      'kBBBBkkkkBBBBk',
      'kBBBk....kBBBk',
      '.kkk......kkk.'
    ],
    upload: [
      '.....kk.....',
      '....kyyk....',
      '...kyyyyk...',
      '..kyyyyyyk..',
      '.kkkkyykkkk.',
      '....kyyk....',
      '....kyyk....',
      'k...kkkk...k',
      'k..........k',
      'kkkkkkkkkkkk'
    ],
    trophy: [
      '..kkkkkkkk..',
      'kkkyywyyykkk',
      'k.kyywyyyk.k',
      'k.kyyyyyyk.k',
      'kkkyyyyyykkk',
      '..kyyyyyyk..',
      '...kyyyyk...',
      '....kyyk....',
      '....kyyk....',
      '...kkkkkk...',
      '..koooooook.',
      '..kkkkkkkk..'
    ],
    star: [
      '.....k.....',
      '....kyk....',
      '...kyyyk...',
      'kkkkyyykkkk',
      '.kyyyyyyyk.',
      '..kyyyyyk..',
      '..kyyyyyk..',
      '.kyyykyyyk.',
      '.kyk...kyk.',
      'kk.......kk'
    ],
    lock: [
      '..kkkkkk..',
      '.kk....kk.',
      '.k......k.',
      '.k......k.',
      'kkkkkkkkkk',
      'kyyyyyyyyk',
      'kyyykkyyyk',
      'kyyykkyyyk',
      'kyyyykyyyk',
      'kyyyyyyyyk',
      'kkkkkkkkkk'
    ],
    clock: [
      '...kkkkkk...',
      '..kwwwwwwk..',
      '.kwwwkwwwwk.',
      'kwwwwkwwwwwk',
      'kwwwwkwwwwwk',
      'kwwwwkkkwwwk',
      'kwwwwwwwwwwk',
      'kwwwwwwwwwwk',
      '.kwwwwwwwwk.',
      '..kwwwwwwk..',
      '...kkkkkk...'
    ],
    check: [
      '.......kkk',
      '......kggk',
      'kkk..kggk.',
      'kggkkggk..',
      '.kgggggk..',
      '..kgggk...',
      '...kkk....'
    ],
    plug: [
      '..kk..kk..',
      '..kk..kk..',
      'kkkkkkkkkk',
      'kggggggggk',
      'kgwggggggk',
      'kggggggggk',
      '.kggggggk.',
      '..kggggk..',
      '...kkkk...',
      '....kk....',
      '....kk....',
      '....kk....'
    ],
    nodes: [
      'kkkk....kkkk',
      'kBBkkkkkkBBk',
      'kBBk....kBBk',
      'kkkk....kkkk',
      '..k......k..',
      '...k....k...',
      '....kkkk....',
      '....kyyk....',
      '....kyyk....',
      '....kkkk....'
    ],
    book: [
      '.kkkk..kkkk.',
      'kwwwwkkwwwwk',
      'kwkkwkkwkkwk',
      'kwwwwkkwwwwk',
      'kwkkwkkwkkwk',
      'kwwwwkkwwwwk',
      'kkkkkkkkkkkk',
      'kggggkkggggk',
      '.kkkk..kkkk.'
    ],
    guest: [
      '....kkkk....',
      '...kssssk...',
      '..kssssssk..',
      '..kssssssk..',
      '..kssssssk..',
      '...kssssk...',
      '....kssk....',
      '..kkssssskk.',
      '.kssssssssk.',
      'kssssssssssk',
      'kssssssssssk',
      'kkkkkkkkkkkk'
    ],
    pause: [
      'kkk.kkk',
      'kkk.kkk',
      'kkk.kkk',
      'kkk.kkk',
      'kkk.kkk',
      'kkk.kkk',
      'kkk.kkk'
    ],
    play: [
      'kk.....',
      'kkkk...',
      'kkkkkk.',
      'kkkkkkk',
      'kkkkkk.',
      'kkkk...',
      'kk.....'
    ]
  };

  function spriteSVG(name) {
    var rows = SPRITES[name];
    if (!rows) return '';
    var h = rows.length;
    var w = 0;
    var paths = {};
    rows.forEach(function (row, y) {
      if (row.length > w) w = row.length;
      var x = 0;
      while (x < row.length) {
        var c = row.charAt(x);
        if (c === '.' || !PAL[c]) { x++; continue; }
        var run = 1;
        while (row.charAt(x + run) === c) run++;
        paths[c] = (paths[c] || '') + 'M' + x + ' ' + y + 'h' + run + 'v1h-' + run + 'z';
        x += run;
      }
    });
    var body = Object.keys(paths).map(function (c) {
      return '<path fill="' + PAL[c] + '" d="' + paths[c] + '"/>';
    }).join('');
    return '<svg xmlns="' + SVG_NS + '" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h +
      '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + body + '</svg>';
  }

  function paintSprites(root) {
    $$('[data-sprite]', root).forEach(function (n) {
      n.innerHTML = spriteSVG(n.getAttribute('data-sprite'));
    });
  }

  /* ------------------------------------------------------------------
     Dates and time
     ------------------------------------------------------------------ */
  var ev = C.event || {};
  var OFFSET = ev.utcOffset || '+05:30';
  var ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

  function addDays(iso, n) {
    var d = new Date(iso + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }

  var DAY = { 1: null, 2: null };
  if (ISO_DATE.test(ev.day1 || '')) {
    DAY[1] = ev.day1;
    DAY[2] = ISO_DATE.test(ev.day2 || '') ? ev.day2 : addDays(ev.day1, 1);
  }
  var HAS_DATES = !!DAY[1];

  function at(day, hhmm) {
    return DAY[day] ? new Date(DAY[day] + 'T' + hhmm + ':00' + OFFSET) : null;
  }

  // ?now=2027-02-16T12:15 previews any moment of the event (clock keeps running)
  var nowShift = 0;
  (function () {
    var q = null;
    try { q = new URLSearchParams(location.search).get('now'); } catch (e) {}
    if (!q) return;
    var s = q;
    if (!/([zZ]|[+-]\d\d:?\d\d)$/.test(s)) {
      if (/T\d\d:\d\d$/.test(s)) s += ':00';
      s += OFFSET;
    }
    var d = new Date(s);
    if (!isNaN(d)) nowShift = d.getTime() - Date.now();
  })();
  function now() { return new Date(Date.now() + nowShift); }

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function parts(iso) {
    var d = new Date(iso + 'T00:00:00Z');
    return { day: d.getUTCDate(), month: MONTHS[d.getUTCMonth()], year: d.getUTCFullYear(), weekday: WEEKDAYS[d.getUTCDay()] };
  }
  function dateRangeText() {
    if (!HAS_DATES) return '';
    var a = parts(DAY[1]);
    var b = parts(DAY[2]);
    if (a.month === b.month && a.year === b.year) return a.day + '–' + b.day + ' ' + a.month + ' ' + a.year;
    if (a.year === b.year) return a.day + ' ' + a.month + ' – ' + b.day + ' ' + b.month + ' ' + a.year;
    return a.day + ' ' + a.month + ' ' + a.year + ' – ' + b.day + ' ' + b.month + ' ' + b.year;
  }
  function dayLabel(n) {
    if (!DAY[n]) return '';
    var p = parts(DAY[n]);
    return p.weekday + ', ' + p.day + ' ' + p.month;
  }

  /* ------------------------------------------------------------------
     Settings from config.js
     ------------------------------------------------------------------ */
  var reg = C.registration || {};
  var guest = C.guest || {};

  function fillFields() {
    var values = {
      dates: dateRangeText(),
      venue: ev.venue,
      eligibility: reg.eligibility,
      fee: reg.fee,
      regDeadline: reg.deadline,
      submissionMethod: (C.submission || {}).method,
      guestName: guest.name,
      guestProfile: guest.profile,
      day1Date: dayLabel(1),
      day2Date: dayLabel(2)
    };
    $$('[data-field]').forEach(function (n) {
      var v = values[n.getAttribute('data-field')];
      if (v && String(v).trim()) {
        n.textContent = v;
        n.classList.remove('is-tba');
      } else {
        n.textContent = n.getAttribute('data-tba') || TBA;
        n.classList.add('is-tba');
      }
    });
  }

  function fillPrizes() {
    var box = $('[data-prizes]');
    if (!box) return;
    var list = Array.isArray(C.prizes) ? C.prizes.filter(function (p) { return p && (p.place || p.reward); }) : [];
    if (!list.length) { box.textContent = TBA; box.classList.add('is-tba'); return; }
    box.textContent = '';
    box.classList.remove('is-tba');
    var ul = el('ul', 'prize-list');
    list.forEach(function (p) {
      ul.appendChild(el('li', null, [p.place, p.reward].filter(Boolean).join(': ')));
    });
    box.appendChild(ul);
  }

  function fillGuestPhoto() {
    var frame = $('[data-guest-photo]');
    if (!frame || !guest.photo) return;
    var img = new Image();
    img.src = guest.photo;
    img.alt = guest.name ? 'Photo of ' + guest.name : 'Photo of the guest';
    img.loading = 'lazy';
    frame.textContent = '';
    frame.appendChild(img);
  }

  function fillLogos() {
    var logos = C.logos || {};
    $$('[data-logo]').forEach(function (slot) {
      var src = logos[slot.getAttribute('data-logo')];
      if (!src) return;
      var img = new Image();
      img.src = src;
      img.alt = slot.textContent.trim() + ' logo';
      slot.textContent = '';
      slot.appendChild(img);
      slot.classList.add('has-logo');
    });
  }

  function fillContacts() {
    var list = $('[data-contacts]');
    var people = Array.isArray(C.contacts) ? C.contacts.filter(function (p) { return p && p.name; }) : [];
    if (!list || !people.length) return;
    list.textContent = '';
    people.forEach(function (p) {
      var li = el('li', 'contact');
      var icon = el('span', 'sprite contact-icon');
      icon.setAttribute('data-sprite', 'guest');
      icon.setAttribute('aria-hidden', 'true');
      li.appendChild(icon);
      var body = el('div');
      body.appendChild(el('p', 'contact-name', p.name));
      if (p.role) body.appendChild(el('p', 'contact-role', p.role));
      var links = el('p', 'contact-links');
      if (p.phone) {
        var tel = el('a', null, p.phone);
        tel.href = 'tel:' + String(p.phone).replace(/[^\d+]/g, '');
        links.appendChild(tel);
      }
      if (p.email) {
        var mail = el('a', null, p.email);
        mail.href = 'mailto:' + p.email;
        links.appendChild(mail);
      }
      if (links.childNodes.length) body.appendChild(links);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  function fillTheme() {
    var t = C.theme || {};
    if (!(t.revealed && t.title)) return;
    $$('[data-theme-slot]').forEach(function (slot) {
      slot.classList.add('is-revealed');
      var lock = $('.sprite', slot);
      if (lock) lock.remove();
      var txt = $('[data-theme-text]', slot);
      if (txt) txt.textContent = 'Theme: ' + t.title;
    });
    var hl = $('[data-theme-highlight]');
    if (hl) hl.textContent = 'This year\u2019s theme is \u201c' + t.title + '\u201d. Every team started from the same line at 2:00 PM on Day 1.';
  }

  function fillRegistration() {
    var status = reg.status || 'soon';
    var open = status === 'open' && reg.url;
    var stateText = $('[data-register-state]');
    var cta = $('[data-register-cta]');

    if (open) {
      $$('[data-register-link]').forEach(function (a) {
        a.href = reg.url;
        a.target = '_blank';
        a.rel = 'noopener';
      });
      if (stateText) stateText.textContent = 'Registration is open. The form opens in a new tab.';
      if (cta) {
        var a = el('a', 'btn btn--primary btn--block', 'Register your team');
        a.href = reg.url;
        a.target = '_blank';
        a.rel = 'noopener';
        cta.replaceWith(a);
      }
    } else if (status === 'closed') {
      if (stateText) stateText.textContent = 'Registration is closed. See you at the jam.';
      if (cta) cta.textContent = 'Registration closed';
    }
  }

  function fillResults() {
    var r = C.results || {};
    var entries = Array.isArray(r.entries) ? r.entries.slice() : [];
    if (!(r.published && entries.length)) return;
    entries.sort(function (a, b) { return (a.rank || 999) - (b.rank || 999); });

    $('#results').hidden = false;
    $$('[data-results-link]').forEach(function (a) { a.hidden = false; });

    var podium = $('[data-podium]');
    entries.slice(0, 3).forEach(function (e) {
      var li = el('li', 'podium-item');
      li.appendChild(el('span', 'podium-rank', String(e.rank)));
      var mid = el('div');
      mid.appendChild(el('p', 'podium-team', e.team || ''));
      mid.appendChild(el('p', 'podium-game', e.game || ''));
      li.appendChild(mid);
      li.appendChild(el('span', 'podium-score', e.score != null ? String(e.score) : ''));
      podium.appendChild(li);
    });

    var body = $('[data-results-body]');
    entries.forEach(function (e) {
      var tr = el('tr');
      [e.rank, e.team, e.game, e.score].forEach(function (v) { tr.appendChild(el('td', null, v != null ? String(v) : '')); });
      body.appendChild(tr);
    });
  }

  function paintStats() {
    $$('[data-stats] .stat').forEach(function (s) {
      var pts = parseInt(s.style.getPropertyValue('--pts'), 10) || 0;
      var bar = $('.stat-bar', s);
      if (!bar) return;
      bar.textContent = '';
      for (var i = 0; i < 6; i++) {
        var b = el('i');
        if (i < pts / 5) b.className = 'on';
        b.style.setProperty('--s', i);
        bar.appendChild(b);
      }
    });
  }

  /* ------------------------------------------------------------------
     Schedule: live status and the countdown
     ------------------------------------------------------------------ */
  var stops = $$('.stop').map(function (li) {
    return {
      li: li,
      day: li.getAttribute('data-day'),
      start: at(li.getAttribute('data-day'), li.getAttribute('data-time')),
      boss: li.hasAttribute('data-deadline'),
      statusEl: $('[data-status-text]', li)
    };
  });
  var deadline = at(2, '13:00');

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function split(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    return { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
  }
  function shortLeft(ms) {
    var t = split(ms);
    if (t.d > 0) return t.d + 'd ' + t.h + 'h';
    if (t.h > 0) return t.h + 'h ' + pad(t.m) + 'm';
    return t.m + 'm ' + pad(t.s) + 's';
  }

  var lastStatusKey = '';
  function updateStatuses(t) {
    if (!HAS_DATES) return;
    var nextStop = null;
    stops.forEach(function (s) {
      if (s.start > t && (!nextStop || s.start < nextStop.start)) nextStop = s;
    });

    var key = '';
    stops.forEach(function (s, i) {
      var sameDay = stops.filter(function (o) { return o.day === s.day; });
      var idx = sameDay.indexOf(s);
      var laterReached = sameDay.slice(idx + 1).some(function (o) { return o.start <= t; });
      var isLast = idx === sameDay.length - 1;
      var status;
      if (s.start > t) status = s === nextStop ? 'next' : 'upcoming';
      else if (laterReached || isLast || s.boss) status = 'done';
      else status = 'current';
      s.status = status;
      key += status.charAt(0);

      s.li.setAttribute('data-status', status);
      var label = '';
      if (s.boss) {
        if (status === 'done') label = 'Submissions closed';
        else if (s.start - t < 48 * 3600 * 1000) label = 'Closes in ' + shortLeft(s.start - t);
        else label = 'Deadline';
      } else if (status === 'current') label = 'You are here';
      else if (status === 'next') label = 'Up next';
      else if (status === 'done') label = 'Done';
      if (s.statusEl && s.statusEl.textContent !== label) s.statusEl.textContent = label;

      var player = $('.player', s.li);
      if (status === 'current' && !player) {
        player = el('span', 'player sprite');
        player.setAttribute('data-sprite', 'jar');
        player.setAttribute('aria-hidden', 'true');
        $('.stop-tile', s.li).appendChild(player);
        paintSprites(s.li.querySelector('.stop-tile'));
      } else if (status !== 'current' && player) {
        player.remove();
      }
    });

    if (key !== lastStatusKey) {
      lastStatusKey = key;
      drawAllPaths();
    }
  }

  function setDigits(node, text) {
    if (!node || node.textContent === text) return;
    var first = node.textContent === '00' && !node.hasAttribute('data-set');
    node.textContent = text;
    node.setAttribute('data-set', '');
    if (first || !motionOn()) return;
    node.classList.remove('flip');
    void node.offsetWidth;
    node.classList.add('flip');
  }

  function updateCountdown(t) {
    var box = $('[data-countdown]');
    var chip = $('[data-deadline-chip]');
    var chipText = $('[data-deadline-chip-text]');
    if (!box) return;

    if (!deadline) {
      box.innerHTML = '<p class="boss-clock-label">Date to be announced</p>';
      return;
    }
    var left = deadline - t;
    if (left <= 0) {
      box.innerHTML = '<p class="boss-clock-label">Submissions are closed.</p>';
      if (chip) chip.hidden = true;
      return;
    }
    var p = split(left);
    var label = box.querySelector('.boss-clock-label');
    if (!box.querySelector('.countdown')) {
      box.innerHTML = '<p class="boss-clock-label">Time left to submit</p>' +
        '<div class="countdown" role="timer" aria-label="Time left to submit">' +
        ['days', 'hrs', 'min', 'sec'].map(function (u) {
          return '<span class="countdown-unit"><b data-u="' + u + '">00</b><span>' + u + '</span></span>';
        }).join('') + '</div>';
      label = box.querySelector('.boss-clock-label');
    }
    setDigits(box.querySelector('[data-u="days"]'), pad(p.d));
    setDigits(box.querySelector('[data-u="hrs"]'), pad(p.h));
    setDigits(box.querySelector('[data-u="min"]'), pad(p.m));
    setDigits(box.querySelector('[data-u="sec"]'), pad(p.s));

    // Header chip: shown from the morning of Day 1 until the deadline
    var day1Start = at(1, '00:00');
    if (chip && day1Start && t >= day1Start) {
      chip.hidden = false;
      chipText.textContent = 'Submit in ' + shortLeft(left);
    } else if (chip) {
      chip.hidden = true;
    }
  }

  function tick() {
    var t = now();
    updateStatuses(t);
    updateCountdown(t);
  }

  /* ------------------------------------------------------------------
     Level map road (drawn between the stop tiles)
     ------------------------------------------------------------------ */
  function drawPath(wrap) {
    var tiles = $$('.stop-tile', wrap);
    var old = $('.map-path', wrap);
    if (tiles.length < 2 || !wrap.offsetWidth) { if (old) old.remove(); return; }

    var box = wrap.getBoundingClientRect();
    var pts = tiles.map(function (tile) {
      var r = tile.getBoundingClientRect();
      return [Math.round(r.left - box.left + r.width / 2), Math.round(r.top - box.top + r.height / 2)];
    });

    function curve(list) {
      var d = 'M' + list[0][0] + ' ' + list[0][1];
      for (var i = 1; i < list.length; i++) {
        var a = list[i - 1], b = list[i], my = Math.round((a[1] + b[1]) / 2);
        d += ' C' + a[0] + ' ' + my + ' ' + b[0] + ' ' + my + ' ' + b[0] + ' ' + b[1];
      }
      return d;
    }

    var d = curve(pts);
    // the stretch of road already travelled is painted butter yellow
    var lis = $$('.stop', wrap);
    var reached = -1;
    lis.forEach(function (li, i) {
      var st = li.getAttribute('data-status');
      if (st === 'done' || st === 'current') reached = i;
    });
    var doneD = reached > 0 ? curve(pts.slice(0, reached + 1)) : '';

    var svg = old || document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'map-path');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('width', Math.round(box.width));
    svg.setAttribute('height', Math.round(box.height));
    svg.setAttribute('viewBox', '0 0 ' + Math.round(box.width) + ' ' + Math.round(box.height));
    svg.innerHTML =
      '<path class="road-edge" d="' + d + '"/>' +
      '<path class="road" d="' + d + '"/>' +
      (doneD ? '<path class="road-done" d="' + doneD + '"/>' : '') +
      '<path class="road-line" d="' + d + '"/>';
    if (!old) wrap.insertBefore(svg, wrap.firstChild);
  }

  function drawAllPaths() { $$('.map-wrap').forEach(drawPath); }

  /* ------------------------------------------------------------------
     Day tabs (phones) / side by side (wide screens)
     ------------------------------------------------------------------ */
  function setupTabs() {
    var tablist = $('.day-tabs');
    if (!tablist) return;
    var tabs = $$('[role="tab"]', tablist);
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var wide = window.matchMedia('(min-width: 960px)');
    var current = 0;

    if (HAS_DATES && now() >= at(2, '00:00')) current = 1;

    function select(i, focus) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (!wide.matches) panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
      drawAllPaths();
    }

    function applyMode() {
      if (wide.matches) {
        tablist.hidden = true;
        panels.forEach(function (p) { p.hidden = false; p.removeAttribute('role'); });
      } else {
        tablist.hidden = false;
        panels.forEach(function (p) { p.setAttribute('role', 'tabpanel'); });
        select(current, false);
      }
      drawAllPaths();
    }

    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i, false); });
      t.addEventListener('keydown', function (e) {
        var k = e.key, n = tabs.length, to = null;
        if (k === 'ArrowRight' || k === 'ArrowDown') to = (i + 1) % n;
        else if (k === 'ArrowLeft' || k === 'ArrowUp') to = (i - 1 + n) % n;
        else if (k === 'Home') to = 0;
        else if (k === 'End') to = n - 1;
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
    });

    if (wide.addEventListener) wide.addEventListener('change', applyMode);
    else if (wide.addListener) wide.addListener(applyMode);
    applyMode();
  }

  /* ------------------------------------------------------------------
     Motion toggle
     ------------------------------------------------------------------ */
  function setupMotion() {
    var btn = $('#motion-toggle');
    if (!btn) return;
    var label = $('[data-motion-label]', btn);
    var icon = $('[data-motion-icon]', btn);

    function render() {
      var off = document.documentElement.getAttribute('data-motion') === 'off';
      label.textContent = off ? 'Play animation' : 'Stop animation';
      icon.setAttribute('data-sprite', off ? 'play' : 'pause');
      icon.innerHTML = spriteSVG(off ? 'play' : 'pause');
    }
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-motion') === 'off' ? 'on' : 'off';
      document.documentElement.setAttribute('data-motion', next);
      try { localStorage.setItem('jam-motion', next); } catch (e) {}
      render();
    });
    render();
  }

  /* ------------------------------------------------------------------
     Highlight the section in view in both navs
     ------------------------------------------------------------------ */
  function setupNavSpy() {
    if (!('IntersectionObserver' in window)) return;
    var links = $$('[data-nav]');
    var ids = ['schedule', 'workshop', 'rules', 'details', 'register', 'results', 'contact'];
    var sections = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (a) {
          if (a.getAttribute('data-nav') === id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s); });
  }

  /* ------------------------------------------------------------------
     Motion and polish: hero entrance, scroll reveal, parallax,
     scroll meter, back-to-top, pixel bursts. All of it respects the
     Stop animation toggle (html[data-motion="off"]).
     ------------------------------------------------------------------ */
  function motionOn() { return document.documentElement.getAttribute('data-motion') !== 'off'; }

  // Hero title: one span per letter so they can drop in like blocks
  function splitTitle() {
    var h = $('.hero-title');
    if (!h || h.getAttribute('data-split')) return;
    var text = h.textContent.trim();
    h.setAttribute('data-split', '1');
    h.textContent = '';
    h.appendChild(el('span', 'visually-hidden', text));
    var vis = el('span', 'title-letters');
    vis.setAttribute('aria-hidden', 'true');
    var i = 0;
    text.split(' ').forEach(function (w, wi, all) {
      var word = el('span', 'title-word' + (/\d/.test(w) ? ' title-word--num' : ''));
      w.split('').forEach(function (ch) {
        var s = el('span', 'title-letter', ch);
        s.style.setProperty('--i', i++);
        word.appendChild(s);
      });
      vis.appendChild(word);
      if (wi < all.length - 1) vis.appendChild(document.createTextNode(' '));
    });
    h.appendChild(vis);
  }

  function addTwinkles() {
    var sky = $('.hero .sky');
    if (!sky) return;
    var spots = [[12, 18], [28, 8], [46, 22], [63, 12], [82, 26], [91, 9], [38, 40], [72, 44]];
    spots.forEach(function (p, i) {
      var t = el('span', 'twinkle');
      t.style.left = p[0] + '%';
      t.style.top = p[1] + '%';
      t.style.setProperty('--d', (i * 0.43).toFixed(2) + 's');
      sky.appendChild(t);
    });
  }

  // Scroll reveal: [selector, style, stagger among siblings]
  var REVEAL = [
    ['.inventory', 'up'],
    ['.section-head', 'up'],
    ['.boss-banner', 'pop'],
    ['.day-tabs', 'up'],
    ['.world-title', 'left'],
    ['.stop-tile', 'pop', '.map'],
    ['.stop-card', 'left', '.map'],
    ['.guest-card', 'left'],
    ['.topics h3', 'up'],
    ['.topic', 'up', '.topic-list'],
    ['.rulebook h3', 'up'],
    ['.rule', 'left', '.rule-list'],
    ['.submit-how', 'up'],
    ['.scoreboard', 'right'],
    ['.stat', 'up', '.stats'],
    ['.scoreboard-total', 'up'],
    ['.fact', 'pop', '.facts'],
    ['.register-grid > div:first-child', 'left'],
    ['.need-list li', 'left', '.need-list'],
    ['.register-box', 'pop'],
    ['.podium-item', 'pop', '.podium'],
    ['.table-wrap', 'up'],
    ['.contact', 'up', '.contacts'],
    ['.footer-inner > *', 'up', '.footer-inner']
  ];

  var revealIO = null;
  function countUp(node) {
    var to = parseInt(node.textContent, 10);
    if (!to || !motionOn() || !window.requestAnimationFrame) return;
    var start = null;
    var dur = 650;
    node.textContent = '0';
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      node.textContent = String(Math.round(to * p));
      if (p < 1) requestAnimationFrame(frame);
    }
    setTimeout(function () { requestAnimationFrame(frame); }, 250);
  }

  function setupReveal() {
    window.__jamMotionReady = true;
    var root = document.documentElement;
    if (!('IntersectionObserver' in window)) { root.classList.remove('reveal-ready'); return; }

    REVEAL.forEach(function (r) {
      $$(r[0]).forEach(function (n) {
        if (n.hasAttribute('data-reveal')) return;
        n.setAttribute('data-reveal', r[1]);
        if (r[2]) {
          var group = n.closest(r[2]);
          var sibs = group ? $$(r[0], group) : [n];
          n.style.setProperty('--i', Math.min(sibs.indexOf(n), 8));
        }
      });
    });

    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target;
        n.classList.add('is-in');
        revealIO.unobserve(n);
        if (n.classList.contains('stat')) countUp($('.stat-pts', n));
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    $$('[data-reveal], .map-wrap').forEach(function (n) { revealIO.observe(n); });
  }

  // Scroll-driven bits, batched into one frame
  function setupScrollFX() {
    var header = $('.site-header');
    var meter = $('.scroll-meter');
    var toTop = $('[data-to-top]');
    var hero = $('.hero');
    var queued = false;

    function update() {
      queued = false;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (meter) {
        // quantised into 40 blocks so the bar grows in pixel steps
        var p = max > 0 ? Math.round(Math.min(1, y / max) * 40) / 40 : 0;
        meter.style.setProperty('--p', (p * 100).toFixed(1) + '%');
      }
      if (toTop) toTop.classList.toggle('is-shown', y > window.innerHeight * 0.9);
      if (hero && y < hero.offsetHeight + 50) hero.style.setProperty('--sy', motionOn() ? Math.round(y) : 0);
    }
    function queue() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    update();

    // gentle pointer parallax in the hero on mouse/trackpad devices
    if (hero && window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var mx = 0, my = 0, pq = false;
      hero.addEventListener('pointermove', function (e) {
        if (!motionOn()) return;
        var r = hero.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        my = ((e.clientY - r.top) / r.height - 0.5) * 2;
        if (pq) return;
        pq = true;
        requestAnimationFrame(function () {
          pq = false;
          hero.style.setProperty('--mx', mx.toFixed(3));
          hero.style.setProperty('--my', my.toFixed(3));
        });
      });
      hero.addEventListener('pointerleave', function () {
        hero.style.setProperty('--mx', 0);
        hero.style.setProperty('--my', 0);
      });
    }
  }

  var BIT_COLORS = ['#E0344F', '#FF8A3D', '#FFC83D', '#3BBF6B', '#3D7BFF', '#FFFFFF'];
  function burst(x, y, count) {
    if (!motionOn()) return;
    var n = count || 10;
    for (var i = 0; i < n; i++) {
      var b = el('span', 'pixel-bit');
      var ang = (Math.PI * 2 * i) / n + Math.random() * 0.5;
      var dist = 34 + Math.random() * 30;
      b.style.left = x + 'px';
      b.style.top = y + 'px';
      b.style.setProperty('--dx', Math.round(Math.cos(ang) * dist) + 'px');
      b.style.setProperty('--dy', Math.round(Math.sin(ang) * dist - 12) + 'px');
      b.style.setProperty('--c', BIT_COLORS[i % BIT_COLORS.length]);
      b.setAttribute('aria-hidden', 'true');
      document.body.appendChild(b);
      (function (node) {
        node.addEventListener('animationend', function () { node.remove(); });
        setTimeout(function () { if (node.parentNode) node.remove(); }, 1200);
      })(b);
    }
  }

  function setupBursts() {
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.btn:not(.is-disabled), .day-tab, .to-top');
      if (!t) return;
      var x = e.clientX, y = e.clientY;
      if (!e.detail || (!x && !y)) {
        var r = t.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      burst(x, y, 10);
    });

    var mascot = $('.mascot');
    if (!mascot) return;
    mascot.addEventListener('animationend', function (e) {
      if (e.animationName === 'drop-in') mascot.classList.add('is-landed');
      if (e.animationName === 'mascot-jump') mascot.classList.remove('is-jumping');
    });
    // motion off or no drop-in animation: count it as landed straight away
    if (!motionOn()) mascot.classList.add('is-landed');
    setTimeout(function () { mascot.classList.add('is-landed'); }, 1400);
    mascot.addEventListener('click', function (e) {
      if (!motionOn()) return;
      mascot.classList.remove('is-jumping');
      void mascot.offsetWidth;
      mascot.classList.add('is-jumping');
      burst(e.clientX, e.clientY, 14);
    });
  }

  /* ------------------------------------------------------------------
     Start
     ------------------------------------------------------------------ */
  splitTitle();
  addTwinkles();
  paintSprites(document);
  fillFields();
  fillPrizes();
  fillGuestPhoto();
  fillLogos();
  fillContacts();
  fillTheme();
  fillRegistration();
  fillResults();
  paintStats();
  paintSprites($('[data-contacts]'));
  setupMotion();
  setupTabs();
  setupNavSpy();
  setupReveal();
  setupScrollFX();
  setupBursts();
  tick();
  if (HAS_DATES) setInterval(tick, 1000);

  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { drawAllPaths(); });
    $$('.map-wrap').forEach(function (w) { ro.observe(w); });
  } else {
    window.addEventListener('resize', drawAllPaths);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawAllPaths);
  window.addEventListener('load', drawAllPaths);
})();
