// Clickable prototype: which button goes where, per learner flow (?flow=new|day4|year3|seeker).
(function () {
  var FLOWS = {
    'new':    { name: 'New learner · Day 0',       home: 'p6-06', career: 'p6-c1' },
    'day4':   { name: 'Already studying · Day 4',  home: 'p6-08', career: 'p6-c1' },
    'year3':  { name: 'Year 3 · Getting ready',    home: 'p6-08', career: 'p6-c3' },
    'seeker': { name: 'Job seeker',                home: 'p6-08', career: 'p6-c4' }
  };
  var flowId = new URLSearchParams(location.search).get('flow');
  if (!FLOWS[flowId]) flowId = 'new';
  var flow = FLOWS[flowId];
  var here = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';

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
    // dashboards
    'dash': [['give consent', 'SOON'], ['see details', 'p6-07'], ['view all', 'PROGRAMS'], ['all programs', 'PROGRAMS:all'], ['view profile', 'HOME']],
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
  var ALIAS = { 'p6-p1': 'dash', 'p6-dp1': 'dash', 'p6-08': 'dash', 'p6-06': 'dash', 'p6-d06': 'dash', 'p6-d01': 'dash', 'p6-d07': 'p6-07',
    'p6-c1': 'career', 'p6-c3': 'career', 'p6-c4': 'career', 'p6-dc1': 'career', 'p6-dc3': 'career', 'p6-dc4': 'career',
    'p6-dc2': 'p6-c2', 'p6-dc5': 'p6-c5', 'p6-dc6': 'p6-c6', 'p6-dc7': 'p6-c7', 'p6-dc8': 'p6-c8' };
  var EVERYWHERE = [['home', 'HOME'], ['career', 'CAREER'], ['assessments', 'PROGRAMME'], ['tests', 'PROGRAMME'], ['back', 'BACK'], ['edubridge learning', 'HOME']];
  var rules = (PAGE[here] || PAGE[ALIAS[here]] || []).concat(EVERYWHERE);

  // Side menu only: the same words are also used on filters and cards.
  var MENU = { 'programs': 'PROGRAMS', 'all programs': 'PROGRAMS:all', 'in progress': 'PROGRAMS:progress', 'completed': 'PROGRAMS:done' };
  // Assessments: the steps on Home, until it has its own page.
  function showProgramme() {
    var el = document.getElementById('programme');
    if (el) el.scrollIntoView({ block: 'start' });
    return !!el;
  }
  function soon() {
    var n = document.getElementById('soon');
    if (!n) { n = document.createElement('p'); n.id = 'soon'; n.setAttribute('role', 'status'); document.body.appendChild(n); }
    n.textContent = 'The consent and documents screens come next.';
    clearTimeout(soon.timer); soon.timer = setTimeout(function () { n.remove(); }, 4000);
  }
  function go(t) {
    if (t === 'BACK') return history.back();
    if (t === 'SOON') return soon();
    if (t === 'PROGRAMME') { if (!showProgramme()) location.href = flow.home + '?flow=' + flowId + '#programme'; return; }
    if (t.indexOf('PROGRAMS') === 0) { location.href = 'p6-p1?flow=' + flowId + '&view=' + (t.split(':')[1] || 'overview'); return; }
    if (t === 'HOME') t = flow.home;
    if (t === 'CAREER') t = flow.career;
    location.href = t + '?flow=' + flowId;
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
    var l = labelOf(el);
    if (el.classList.contains('eb-nav-item') && MENU[l]) return MENU[l];
    for (var i = 0; i < rules.length; i++) if (l.indexOf(rules[i][0]) === 0) return rules[i][1];
    return null;
  }
  var SEL = 'button,a,[role=button],[role=tab],.eb-card-action,.su-logo,.eb-sidebar-logo,.eb-topbar-logo';
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest(SEL);
    if (!el) return;
    if (el.matches('.eb-nav-top .eb-nav-item')) sweep(el);
    var t = targetFor(el);
    if (t) { e.preventDefault(); e.stopPropagation(); go(t); }
  }, true);

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () { // after the screen has rendered
      if (location.hash === '#programme') showProgramme();
      sweepOnArrival();
      var all = document.querySelectorAll(SEL);
      for (var i = 0; i < all.length; i++) if (targetFor(all[i])) all[i].style.cursor = 'pointer';
    }, 300);
    var chip = document.createElement('a');
    chip.href = './?flow=' + flowId;
    chip.textContent = '☰';
    chip.title = 'All flows · now in: ' + flow.name;
    chip.setAttribute('aria-label', chip.title);
    // Right edge, half way down: clear of the menus, Riya and the bottom buttons.
    chip.style.cssText = 'position:fixed;right:0;top:50%;z-index:99;display:grid;place-items:center;width:28px;height:44px;border-radius:12px 0 0 12px;background:rgba(41,51,83,.88);color:#fff;font:600 14px/1 system-ui,sans-serif;text-decoration:none';
    document.body.appendChild(chip);
  });
})();
