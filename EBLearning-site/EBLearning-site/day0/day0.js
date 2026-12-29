// Made by day0-to-live-site.py: change voice-day0-python instead.
// Phone or desktop layout, moving between steps, choosing answers, popups.
// The page never reloads inside Day 0: the next screen is fetched and only what differs is changed.
(function () {
  var LEAVE = {'done': 'p6-v8?flow=day0#done', 'start': 'p6-06?flow=tested'};
  function here() { return location.pathname.split('/').pop().replace(/^day0-|\.html$/g, ''); }
  var BREAK = 1024; // narrower than this = phone layout
  var html = document.documentElement, body = document.body, shown;

  function layout() {
    var phone = window.innerWidth < BREAK;
    if (phone !== shown) {
      shown = phone;
      var t = document.getElementById(phone ? 'phone' : 'desktop'); // only the VOICE home has these
      if (t) {
        var old = document.querySelector('.eb-screen');
        if (old) old.remove();
        body.insertBefore(t.content.cloneNode(true), body.firstChild);
      }
      document.querySelectorAll('.eb-screen').forEach(function (e) { e.classList.toggle('eb-mobile', phone); e.classList.toggle('eb-desktop', !phone); });
      document.querySelectorAll('.p6-ground').forEach(function (e) { e.classList.toggle('is-phone', phone); });
      document.querySelectorAll('.p6-modal').forEach(function (e) { e.classList.toggle('is-sheet', phone); });
    }
    // The desktop design is 1440 wide: smaller laptops show it scaled down.
    var zoom = phone ? 1 : Math.min(1, html.clientWidth / 1440);
    body.style.zoom = zoom;
    html.style.setProperty('--zoom', zoom);
  }
  layout();
  window.addEventListener('resize', layout);
  window.addEventListener('scroll', function () { html.classList.toggle('is-scrolled', window.scrollY > 4); }, { passive: true });

  // Popups: focus goes in, the page behind can't be reached, Esc or a tap outside closes.
  var cameFrom;
  function popup(name) {
    var el = document.querySelector('[data-pop="' + (name || html.dataset.open) + '"]');
    if (!el) return;
    if (name) { cameFrom = document.activeElement; html.dataset.open = name; } else { delete html.dataset.open; if (location.hash) history.replaceState(null, '', location.pathname + location.search); }
    Array.prototype.forEach.call(el.parentElement.children, function (c) { if (c !== el) c.inert = !!name; });
    var focus = name ? el.querySelector('.eb-btn-primary, .vh-play') : cameFrom;
    if (focus) focus.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') popup(); });

  function pick(el) { // one answer per question, or several where the question has data-multi
    var on = el.getAttribute('aria-pressed') === 'true', group = el.closest('[role=group]'), many = group.hasAttribute('data-multi');
    if (!many) group.querySelectorAll('[aria-pressed]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    el.setAttribute('aria-pressed', many ? String(!on) : 'true');
  }

  // ---------- moving between screens ----------
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var pages = {}, answers = {}, busy = false, ticks = [];
  // answers = what she chose or wrote, by step number, so going back keeps it.
  // shortcut: kept in this tab only, send it to the server when saving is built.
  function wait(ms) { return new Promise(function (r) { setTimeout(r, calm.matches ? 0 : ms); }); }
  function wiz() { return document.querySelector('.vh-wiz'); }
  function get(key) {
    if (!pages[key]) {
      pages[key] = fetch('day0-' + key).then(function (r) { if (!r.ok) throw Error(r.status); return r.text(); });
      pages[key].catch(function () { delete pages[key]; });
    }
    return pages[key];
  }
  function getReady() { // load the next screens early, so a tap answers at once
    document.querySelectorAll('.p6-ground [data-go]').forEach(function (b) { if (!LEAVE[b.dataset.go]) get(b.dataset.go).catch(function () {}); });
  }

  function remember() {
    var w = wiz();
    if (!w || w.dataset.state === 'listening') return;
    answers[w.dataset.step] = {
      key: here(),
      picked: Array.prototype.map.call(w.querySelectorAll('[aria-pressed]'), function (b) { return b.getAttribute('aria-pressed'); }),
      typed: Array.prototype.map.call(w.querySelectorAll('input, textarea'), function (f) { return f.readOnly ? f.dataset.all : f.value; })
    };
  }
  function putBack(w, saved) {
    w.querySelectorAll('[aria-pressed]').forEach(function (b, i) { b.setAttribute('aria-pressed', saved.picked[i]); });
    w.querySelectorAll('input, textarea').forEach(function (f, i) { f.value = saved.typed[i]; });
  }

  function clock(s) { return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function every(ms, run) { ticks.push(setInterval(run, ms)); }
  function start(w, came) { // things that move by themselves in a state
    ticks.forEach(clearInterval); ticks = [];
    if (w.dataset.state === 'listening') {
      var s = 0, times = w.querySelectorAll('.vh-time'), nums = w.querySelectorAll('.vh-nums span'), at = 0;
      times.forEach(function (t) { t.textContent = '0:00'; });
      if (times.length) every(1000, function () { s++; times.forEach(function (t) { t.textContent = clock(s); }); });
      if (nums.length) { // sample: the real one lights a number when it hears it
        nums[0].className = 'is-now';
        every(1100, function () {
          nums[at].className = 'is-done'; at++;
          if (nums[at]) nums[at].className = 'is-now'; else go(w.querySelector('.vh-mic').dataset.go);
        });
      }
    }
    var box = w.querySelector('textarea');
    if (box && came === 'listening' && w.dataset.state === 'words' && !calm.matches) { // her words arrive one by one
      var words = box.value.split(' '), n = 0;
      box.dataset.all = box.value; box.value = ''; box.readOnly = true;
      every(55, function () {
        box.value = words.slice(0, ++n).join(' ');
        if (n >= words.length) { ticks.forEach(clearInterval); ticks = []; box.readOnly = false; }
      });
    }
  }

  function fresh(el) { el.classList.remove('is-new'); void el.offsetWidth; el.classList.add('is-new'); }
  function swap(old, now) { // change an element only if it differs
    if (old.innerHTML !== now.innerHTML) { old.innerHTML = now.innerHTML; fresh(old); }
    old.className = now.className + (old.classList.contains('is-new') ? ' is-new' : '');
  }
  function sameStep(w, next) { // mic tapped, or typing: the title, box and mic stay where they are
    var came = w.dataset.state, state = next.dataset.state, box = w.querySelector('textarea'), nextBox = next.querySelector('textarea');
    var mic = w.querySelector('.vh-mic'), nextMic = next.querySelector('.vh-mic');
    var ask = w.querySelector('.vh-ask');
    ask.style.minHeight = ask.offsetHeight + 'px'; // a shorter line from Riya must not pull the title up
    w.dataset.state = state;
    w.querySelector('.riya').replaceWith(next.querySelector('.riya'));
    swap(w.querySelector('.vh-ask p'), next.querySelector('.vh-ask p'));
    ['class', 'aria-label', 'data-go'].forEach(function (a) { mic.setAttribute(a, nextMic.getAttribute(a)); });
    mic.disabled = nextMic.disabled;
    ['.vh-talk b', '.vh-talk small', '.vh-stage > p', '.vh-stage > small'].forEach(function (q) { var e = w.querySelector(q); if (e) swap(e, next.querySelector(q)); });
    w.querySelectorAll('.vh-nums span').forEach(function (n, i) { n.className = next.querySelectorAll('.vh-nums span')[i].className; });
    if (box) {
      box.placeholder = nextBox.placeholder; box.readOnly = false;
      if (state === 'words') box.value = nextBox.value;
      if (state === 'ready' && came === 'words') box.value = '';
    }
    swap(w.querySelector('.vh-wiz-foot'), next.querySelector('.vh-wiz-foot'));
    start(w, came);
    if (state === 'typing' && document.activeElement !== box) box.focus();
    else if (state === 'words') w.querySelector('.vh-wiz-foot .eb-btn-primary').focus({ preventScroll: true });
  }
  async function newStep(w, next, saved) {
    var way = Number(next.dataset.step) > Number(w.dataset.step) ? 1 : -1;
    var mid = w.querySelector('.vh-wiz-mid'), foot = w.querySelector('.vh-wiz-foot'), top = w.querySelector('.vh-wiz-top');
    w.style.setProperty('--way', way);
    mid.classList.remove('is-coming');
    mid.classList.add('is-leaving'); foot.classList.add('is-leaving');
    await wait(130);
    w.dataset.step = next.dataset.step; w.dataset.state = next.dataset.state;
    var back = top.querySelector('.vh-back'), nextBack = next.querySelector('.vh-back');
    if (back) back.remove();
    if (nextBack) top.prepend(nextBack);
    top.querySelector('.eb-progress-top').innerHTML = next.querySelector('.eb-progress-top').innerHTML;
    var bars = top.querySelector('.eb-steps'), nextBars = next.querySelector('.eb-steps');
    bars.setAttribute('aria-valuenow', nextBars.getAttribute('aria-valuenow'));
    Array.prototype.forEach.call(bars.children, function (b, i) { b.className = nextBars.children[i].className; });
    mid.innerHTML = next.querySelector('.vh-wiz-mid').innerHTML;
    foot.className = next.querySelector('.vh-wiz-foot').className; foot.innerHTML = next.querySelector('.vh-wiz-foot').innerHTML;
    if (saved) putBack(w, saved);
    mid.scrollTop = 0; window.scrollTo(0, 0);
    mid.classList.remove('is-leaving'); mid.classList.add('is-coming'); fresh(foot);
    start(w);
    var h1 = mid.querySelector('h1'); h1.tabIndex = -1; h1.focus({ preventScroll: true });
  }

  async function go(key, fromHistory) {
    if (busy) return;
    busy = true;
    try {
      remember();
      var w = wiz(), number = parseInt(key, 10), saved = number && !(w && w.dataset.step === String(number)) && answers[number];
      if (saved) key = saved.key;
      if (LEAVE[key]) { // back to the rest of the site
        if (w) { w.style.setProperty('--way', 1); w.querySelector('.vh-panel').classList.add('is-leaving'); await wait(130); }
        location.href = LEAVE[key]; // #done opens Riya's cheer
        return;
      }
      var doc = new DOMParser().parseFromString(await get(key), 'text/html'), next = doc.querySelector('.vh-wiz');
      var same = w && next && w.dataset.step === next.dataset.step;
      if (!fromHistory) history[same ? 'replaceState' : 'pushState'](null, '', 'day0-' + key);
      document.title = doc.title;
      if (same) sameStep(w, next);
      else if (w && next) await newStep(w, next, saved);
      else { // to or from Riya's invite
        var ground = document.querySelector('.p6-ground');
        delete html.dataset.open; shown = undefined;
        ground.innerHTML = doc.querySelector('.p6-ground').innerHTML;
        layout();
        if (wiz()) { if (saved) putBack(wiz(), saved); wiz().querySelector('.vh-wiz-mid').classList.add('is-coming'); start(wiz()); }
      }
      getReady();
    } catch (e) {
      location.href = 'day0-' + key; // no script help left: open it the plain way
    } finally {
      busy = false;
    }
  }
  window.addEventListener('popstate', function () { go(here(), true); });
  window.addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
  document.addEventListener('focusin', function (e) { // tapping the empty box means she wants to type
    var w = wiz();
    if (w && w.dataset.state === 'ready' && e.target.matches('textarea')) go(w.dataset.step + 't');
  });
  if (wiz()) { wiz().querySelector('.vh-wiz-mid').classList.add('is-coming'); start(wiz()); }
  if (!document.getElementById('phone')) getReady();
  else if (location.hash === '#done') popup('done');

  var timer;
  function note(text) { // says what a part that isn't connected yet will do
    var n = document.getElementById('soon');
    if (!n) { n = document.createElement('p'); n.id = 'soon'; n.setAttribute('role', 'status'); body.appendChild(n); }
    n.textContent = text;
    clearTimeout(timer); timer = setTimeout(function () { n.remove(); }, 4000);
  }

  document.addEventListener('click', function (e) {
    if (e.target.matches('.p6-scrim')) return popup();
    var el = e.target.closest('button, a');
    if (!el) return;
    if (el.matches('.vh-box, .vh-opt')) return pick(el);
    if (el.dataset.go) {
      var box = document.querySelector('.vh-wiz textarea');
      if (box && el.matches('.vh-wiz-foot .eb-btn-primary') && !box.readOnly && !box.value.trim()) { box.focus(); return note('Type a few words first.'); }
      if (box && /t$/.test(el.dataset.go)) box.focus(); // straight from her tap, so phones open the keyboard
      go(el.dataset.go);
    }
    else if (el.dataset.open) popup(el.dataset.open);
    else if ('close' in el.dataset) popup();
    else if (el.dataset.soon) note(el.dataset.soon);
    if (el.tagName === 'A') e.preventDefault();
  });
})();
