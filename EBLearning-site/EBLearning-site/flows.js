// Clickable prototype: which button goes where, per learner flow (?flow=new|…|day4|year3|seeker).
(function () {
  var FLOWS = {
    // One learner's story, step by step. now = greeting, day and time in the top bar (demo time, so it matches the screens).
    'new':    { name: 'New learner · just signed up', home: 'p6-06', career: 'p6-c1', now: ['Good Morning', 'Friday, Jan 9 10:15 AM'] },
    'ready':  { name: 'Consent given',                home: 'p6-06', career: 'p6-c1', now: ['Good Morning', 'Friday, Jan 9 10:30 AM'] },
    'tested': { name: 'First test done',              home: 'p6-06', career: 'p6-c1', now: ['Good Morning', 'Friday, Jan 9 11:10 AM'] },
    'day0':   { name: 'VOICE Day 0 done',             home: 'p6-06', career: 'p6-c1', now: ['Good Morning', 'Friday, Jan 9 11:52 AM'] },
    'day1':   { name: 'VOICE Day 1 · class is live',  home: 'p6-06', career: 'p6-c1', now: ['Good Afternoon', 'Monday, Jan 12 3:58 PM'] },
    'day1a':  { name: 'VOICE Day 1 · class done',     home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Monday, Jan 12 5:40 PM'] },
    'day1b':  { name: 'VOICE Day 1 · Your Turn done', home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Monday, Jan 12 6:50 PM'] },
    'day1c':  { name: 'VOICE Day 1 · lesson done',    home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Monday, Jan 12 7:55 PM'] },
    'day1d':  { name: 'VOICE Day 1 done',             home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Monday, Jan 12 8:30 PM'] },
    'day2':   { name: 'VOICE Day 2 · class is live',  home: 'p6-06', career: 'p6-c1', now: ['Good Afternoon', 'Tuesday, Jan 13 3:58 PM'] },
    'day2a':  { name: 'VOICE Day 2 · class done',     home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Tuesday, Jan 13 5:40 PM'] },
    'day2b':  { name: 'VOICE Day 2 · Your Turn done', home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Tuesday, Jan 13 6:50 PM'] },
    'day2c':  { name: 'VOICE Day 2 · lesson done',    home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Tuesday, Jan 13 7:55 PM'] },
    'day2d':  { name: 'VOICE Day 2 done',             home: 'p6-06', career: 'p6-c1', now: ['Good Evening', 'Tuesday, Jan 13 8:30 PM'] },
    'day4':   { name: 'Already studying · Day 4',     home: 'p6-08', career: 'p6-c1', now: ['Good Morning', 'Thursday, Jan 15 11:52 AM'] },
    'day4b':  { name: 'Day 4 · missed one class',    home: 'p6-08', career: 'p6-c1', now: ['Good Morning', 'Thursday, Jan 15 11:52 AM'] },
    'year3':  { name: 'Year 3 · Getting ready',       home: 'p6-08', career: 'p6-c3', now: ['Good Morning', 'Tuesday, Jun 10 11:52 AM'] },
    'seeker': { name: 'Job seeker',                   home: 'p6-08', career: 'p6-c4', now: ['Good Morning', 'Tuesday, Jun 10 11:52 AM'] }
  };
  var flowId = new URLSearchParams(location.search).get('flow');
  if (!FLOWS[flowId]) flowId = 'new';
  var flow = FLOWS[flowId];
  window.flowId = flowId;
  window.flowNow = [{ hello: flow.now[0], name: 'Priya', when: flow.now[1] }];
  // data-when="new day0": shown only in those flows.
  document.write('<style>[data-when]:not([data-when~="' + flowId + '"]){display:none!important}</style>');
  var here = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  here = here.replace(/^p6-d([agtv]\d)/, 'p6-$1'); // new pages: phone and desktop share rules

  // [label starts with (lower case), target]. Targets: page name, BACK, HOME, CAREER.
  var JOB = [['back to jobs', 'CAREER'], ['practise', 'p6-c2'], ['junior accounts', 'p6-c5'], ['store associate', 'p6-c5'], ['telecaller', 'p6-c5']];
  var PAGE = {
    // phone sign-up
    'p6-r01': [['join voice', 'p6-r02'], ['log in', 'HOME'], ['i already have', 'HOME']],
    'p6-r02': [['send code', 'p6-r03']],
    'p6-r03': [['verify', 'p6-r04']],
    'p6-r04': [['send email code', 'p6-r05'], ["i don't have an email", 'p6-r05']],
    'p6-r05': [['verify and go', 'HOME']],
    // desktop sign-up
    'p6-dr01': [['register yourself', 'p6-dr02'], ['log in', 'HOME'], ['i already have', 'HOME']],
    'p6-dr02': [['send email code', 'p6-dr03'], ["i don't have an email", 'p6-dr03']],
    'p6-dr03': [['verify email', 'p6-dr04']],
    'p6-dr04': [['send code', 'p6-dr05']],
    'p6-dr05': [['verify', 'p6-dr06']],
    'p6-dr06': [['continue', 'p6-dr07'], ['take a photo', 'p6-dr07'], ['choose from', 'p6-dr07'], ["i don't have it", 'p6-dr07']],
    'p6-dr07': [['verify and go', 'HOME']],
    // consent, first test (college ID or marks memo is taken at sign up)
    'p6-g1': [['continue', 'p6-t1?flow=ready'], ['finish later', 'HOME']],
    'p6-t1': [['start', 'p6-t2'], ['take it later', 'HOME'], ['finish later', 'HOME']],
    'p6-t2': [['next', 'p6-t3'], ['i’m done', 'p6-t3'], ['i can’t', 'p6-t3'], ['finish later', 'HOME']],
    'p6-t3': [['finish later', 'HOME'], ['finish', 'p6-t4?flow=tested'], ['i’m not sure', 'p6-t4?flow=tested']],
    'p6-t4': [['go to my home', 'p6-06?flow=tested#riya'], ['finish later', 'HOME']],
    // VOICE. Day 0 itself is day0-*.html with its own script.
    'p6-v8': [['edubridge home', 'HOME'], ['back to edubridge', 'HOME'], ['nest', 'VOICE'], ['journey', 'p6-v9'], ['riya', 'SOON:Riya’s own page comes next.'], ['profile', 'SOON:The VOICE profile comes next.']],
    // VOICE Day 1
    'p6-a1': [['finish later', 'VOICE'], ['leave class', 'VOICE'], ['finish class', 'p6-v8?flow=' + (/^day2/.test(flowId) ? 'day2a' : 'day1a')]],
    'p6-a2': [['finish later', 'VOICE'], ['start talking', 'p6-a2b'], ["i can't", 'VOICE']],
    'p6-a2b': [['finish later', 'VOICE'], ['i’m done', 'p6-a2c'], ['start again', 'p6-a2']],
    'p6-a2c': [['finish later', 'VOICE'], ['next', 'p6-v8?flow=day1b'], ['say it again', 'p6-a2']],
    'p6-a3': [['finish later', 'VOICE'], ["i've watched", 'p6-v8?flow=day1c'], ['watch later', 'VOICE'], ['play', 'SOON:The lesson video goes here.']],
    'p6-a4': [['finish later', 'VOICE'], ['finish day 1', 'p6-v8?flow=day1d'], ['i’m done', 'p6-v8?flow=day1d'], ['i can’t', 'VOICE']],
    // dashboards
    'dash': [['start day 0', 'OPEN:riya'], ['open voice', 'VOICE'], ['continue', 'VOICE'], ['4:00', 'VOICE'], ['5:45', 'VOICE'], ['afterclass', 'VOICE'], ['see my courses', 'PROGRAMS'], ['see details', 'p6-07'], ['view all', 'PROGRAMS'], ['all programs', 'PROGRAMS:all'], ['view profile', 'p6-me']],
    'p6-07': [['close', 'BACK'], ['got it', 'BACK']],
    // career
    'career': [['try a practice', 'p6-c2'], ['practise', 'p6-c2'], ['mock', 'p6-c2'], ['view', 'p6-c5'], ['apply', 'p6-c6'],
               ['see drive', 'p6-c8'], ['walk-in drives', 'p6-c8']],
    'p6-c2': [['exit', 'BACK']],
    'p6-c5': [['apply', 'p6-c6']].concat(JOB),
    'p6-c6': [['send application', 'p6-c7'], ['cancel', 'p6-c5'], ['close', 'p6-c5']].concat(JOB),
    'p6-c7': JOB,
    'p6-c8': [["i'll go", 'CAREER']].concat(JOB)
  };
  var ALIAS = { 'p6-v9': 'p6-v8', 'p6-p1': 'dash', 'p6-dp1': 'dash', 'p6-08': 'dash', 'p6-06': 'dash', 'p6-d06': 'dash', 'p6-d01': 'dash', 'p6-d07': 'p6-07',
    'p6-c1': 'career', 'p6-c3': 'career', 'p6-c4': 'career', 'p6-dc1': 'career', 'p6-dc3': 'career', 'p6-dc4': 'career',
    'p6-dc2': 'p6-c2', 'p6-dc5': 'p6-c5', 'p6-dc6': 'p6-c6', 'p6-dc7': 'p6-c7', 'p6-dc8': 'p6-c8' };
  var EVERYWHERE = [['home', 'HOME'], ['career', 'CAREER'], ['assessments', 'PROGRAMME'], ['tests', 'PROGRAMME'], ['profile', 'p6-me'], ['settings', 'p6-me#settings'], ['log out', 'p6-r01'], ['back', 'BACK'], ['edubridge learning', 'HOME']];
  var rules = (PAGE[here] || PAGE[ALIAS[here]] || []).concat(EVERYWHERE);

  // Inside a popup (Riya's welcome, leaving Day 0 early).
  var POP = { "let's start": 'day0-1', 'maybe later': 'CLOSE', 'close': 'CLOSE', 'thank you, riya!': 'CLOSE' };

  // Side menu only: the same words are also used on filters and cards.
  var MENU = { 'programs': 'PROGRAMS', 'all programs': 'PROGRAMS:all', 'in progress': 'PROGRAMS:progress', 'completed': 'PROGRAMS:done' };
  // Assessments: the steps on Home, until it has its own page.
  function showProgramme() {
    var el = document.getElementById('programme');
    if (el) el.scrollIntoView({ block: 'start' });
    return !!el;
  }
  // Popups: focus goes in, the page behind can't be reached, Esc or a click outside closes.
  var cameFrom;
  function popup(name) {
    var el = document.querySelector('[data-pop' + (name ? '="' + name + '"' : '') + ']');
    if (!el) return;
    if (name) { document.documentElement.dataset.open = name; cameFrom = document.activeElement; }
    else { delete document.documentElement.dataset.open; if (/^#(riya|done)$/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); }
    [].forEach.call(el.parentElement.children, function (c) { if (c !== el) c.inert = !!name; });
    var f = name ? el.querySelector('.eb-btn-primary, .vh-play') : cameFrom;
    if (f) f.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.documentElement.dataset.open) popup(); });
  function say(text) { // the browser's own voice stands in for the recording
    if (!window.speechSynthesis) return soon('The recording plays here.');
    speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(text); u.lang = 'en-IN'; u.rate = 0.9; speechSynthesis.speak(u);
  }
  function pick(el) { // tap to choose: one per group, or several where data-multi is set
    var on = el.getAttribute('aria-pressed') === 'true', many = el.closest('[data-multi]');
    if (!many) [].forEach.call(el.closest('[role=group]').querySelectorAll('[aria-pressed]'), function (b) { b.setAttribute('aria-pressed', 'false'); });
    el.setAttribute('aria-pressed', many ? String(!on) : 'true');
    if (el.dataset.on) el.textContent = on ? el.dataset.off : el.dataset.on;
  }
  function soon(text) {
    var n = document.getElementById('soon');
    if (!n) { n = document.createElement('p'); n.id = 'soon'; n.setAttribute('role', 'status'); (document.querySelector('dialog:modal') || document.body).appendChild(n); }
    n.textContent = text;
    clearTimeout(soon.timer); soon.timer = setTimeout(function () { n.remove(); }, 4000);
  }
  function go(t) {
    if (t === 'BACK') return history.back();
    if (t.indexOf('SOON:') === 0) return soon(t.slice(5));
    if (t.indexOf('OPEN:') === 0) return popup(t.slice(5));
    if (t === 'CLOSE') return popup();
    if (t === 'VOICE') { if (!/^day/.test(flowId)) return soon(/^(new|ready|tested)$/.test(flowId) ? 'Opens after Day 0.' : 'VOICE isn\u2019t part of this story.'); t = 'p6-v8'; }
    if (t[0] === '#') { location.hash = t; return; }
    if (t.indexOf('?') > 0) { location.href = t; return; }
    if (t === 'PROGRAMME') { if (!showProgramme()) location.href = flow.home + '?flow=' + flowId + '#programme'; return; }
    if (t.indexOf('PROGRAMS') === 0) { location.href = 'p6-p1?flow=' + flowId + '&view=' + (t.split(':')[1] || 'overview'); return; }
    if (t === 'HOME') t = flow.home;
    if (t === 'CAREER') t = flow.career;
    t = t.split('#'); location.href = t[0] + '?flow=' + flowId + (t[1] ? '#' + t[1] : '');
  }
  // The light sweep starts on click and plays on the page that opens.
  function sweep(el) {
    el.classList.remove('is-sweep'); void el.offsetWidth; el.classList.add('is-sweep');
    el.addEventListener('animationend', function () { el.classList.remove('is-sweep'); }, { once: true });
    try { sessionStorage.setItem('nav-sweep', labelOf(el)); } catch (e) {}
  }
  function sweepOnArrival() {
    var l; try { l = sessionStorage.getItem('nav-sweep'); sessionStorage.removeItem('nav-sweep'); } catch (e) {}
    var el = document.querySelector('.eb-nav-top .eb-nav-item[aria-current="page"]');
    if (l && el && labelOf(el) === l) { sweep(el); try { sessionStorage.removeItem('nav-sweep'); } catch (e) {} }
  }
  function labelOf(el) {
    var img = el.querySelector && el.querySelector('img[alt]');
    return (el.getAttribute('aria-label') || el.textContent || (img && img.alt) || '').replace(/\s+/g, ' ').trim().toLowerCase();
  }
  function targetFor(el) {
    var l = labelOf(el), g = el.closest('[data-go]'), step = l.match(/^back to step (\d)/);
    if (g) return g.dataset.go;
    if (step) return here.slice(0, 4) + step[1];
    if (el.closest('[data-pop]')) return POP[l] || null;
    if (el.classList.contains('eb-nav-item') && MENU[l]) return MENU[l];
    for (var i = 0; i < rules.length; i++) if (l.indexOf(rules[i][0]) === 0) return rules[i][1];
    return null;
  }
  var SEL = 'button,a,[role=button],[role=tab],.eb-card-action,.su-logo,.eb-sidebar-logo,.eb-topbar-logo';
  document.addEventListener('click', function (e) {
    if (e.target.matches && e.target.matches('.p6-scrim') && e.target.closest('[data-pop]')) return popup();
    var el = e.target.closest && e.target.closest(SEL);
    if (!el) return;
    if (el.matches('.vh-box,.vh-opt')) return pick(el);
    if (el.dataset.say) return say(el.dataset.say);
    if (labelOf(el).indexOf('listen to your') === 0) return say(document.querySelector('.vh-write').textContent);
    if (el.matches('.eb-nav-top .eb-nav-item')) sweep(el);
    var t = targetFor(el);
    if (t) { e.preventDefault(); e.stopPropagation(); go(t); }
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { // after the screen has rendered
      if (location.hash === '#programme') showProgramme();
      sweepOnArrival();
      var part = document.querySelector('.vh-part.is-live details'); if (part) part.open = true; // VOICE: the current part starts open
      if (/^#(riya|done)$/.test(location.hash)) popup(location.hash.slice(1)); // Riya's invite, or her cheer after Day 0
      var all = document.querySelectorAll(SEL);
      for (var i = 0; i < all.length; i++) if (targetFor(all[i])) all[i].style.cursor = 'pointer';
    }, 300);
    var chip = document.createElement('a');
    chip.href = './?flow=' + flowId;
    chip.textContent = '☰';
    chip.title = 'All flows · now in: ' + flow.name;
    chip.setAttribute('aria-label', chip.title);
    // Right edge, half way down: clear of the menus, Riya and the bottom buttons.
    chip.style.cssText = 'position:fixed;right:0;top:50%;z-index:39;display:grid;place-items:center;width:28px;height:44px;border-radius:12px 0 0 12px;background:rgba(41,51,83,.88);color:#fff;font:600 14px/1 system-ui,sans-serif;text-decoration:none';
    document.body.appendChild(chip);
  });
})();
