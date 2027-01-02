// Riya in the bottom right corner of the desktop pages: says hello once per visit, and every time the Nest opens.
document.addEventListener('DOMContentLoaded', function () {
  var page = location.pathname, onNest = /p6-dv8/.test(page), onJourney = /p6-dv9/.test(page), onHome = /p6-d0/.test(page), timer, seen,
    how = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  try { seen = sessionStorage.getItem('riya-hello'); } catch (e) {}

  var box = document.createElement('aside');
  box.className = 'rh';
  box.setAttribute('aria-label', 'Help from Riya');
  box.innerHTML =
    '<div class="rh-say" id="rh-say" hidden>' +
      '<button type="button" class="rh-x" aria-label="Hide Riya’s message"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>' +
      '<p role="status"><b></b><span></span></p>' +
      '<div class="rh-asks">' +
        '<button type="button" ' + (onNest || onJourney || onHome ? 'data-now' : 'data-go="HOME"') + '>What do I do now?</button>' +
        (!onNest && !(onHome && /^day/.test(window.flowId)) ? '' : '<button type="button" data-go="p6-v9">I missed a class</button>') +
        '<button type="button" data-go="SOON:I can’t chat here yet. That’s coming next!">Ask me something else</button>' +
      '</div>' +
    '</div>' +
    '<button type="button" class="rh-riya" aria-label="Ask Riya for help" aria-expanded="false" aria-controls="rh-say"><span class="riya"><img src="riya/idle.webp" alt=""></span></button>';
  document.body.appendChild(box);

  var say = box.querySelector('.rh-say'), asks = box.querySelector('.rh-asks'), riya = box.querySelector('.rh-riya'), spot = box.querySelector('.riya');
  function show(open, title, text, help) {
    clearTimeout(timer);
    if (open) { say.querySelector('b').textContent = title; say.querySelector('span').textContent = text; }
    say.hidden = !open; asks.hidden = !help;
    riya.setAttribute('aria-expanded', !!help);
    if (open) wave();
  }
  // She has her own moving picture here, next to the one riya.js keeps for the rest of the page.
  var cv = document.createElement('canvas'), resting, me;
  cv.setAttribute('aria-hidden', 'true');
  spot.prepend(cv);
  me = Riya(cv, { files: function (n) { return 'riya/parts/' + n + '.webp'; }, all: false, fps: 30 });
  if (me.ready) me.ready.then(function () { cv.className = 'is-on'; }, function () {});
  cv.addEventListener('webglcontextlost', function () { cv.className = ''; });
  function pose(name) { return Promise.resolve(me.set(name)).catch(function () {}); }
  function wave() { // two waves, then she just breathes and blinks
    clearTimeout(resting);
    pose('wave').then(function () { spot.dataset.pose = 'wave'; });
    resting = setTimeout(function () {
      pose('idle');
      resting = setTimeout(function () { delete spot.dataset.pose; }, 500); // her hand is back in before the ring closes over it
    }, 5600);
  }
  riya.addEventListener('mouseenter', function () { if (!spot.dataset.pose) wave(); });
  window.addEventListener('pointermove', function (e) { // her eyes follow the mouse
    if (e.pointerType !== 'mouse') return;
    var b = cv.getBoundingClientRect();
    me.look((e.clientX - b.left - b.width / 2) / 400, (e.clientY - b.top - b.height / 2) / 400);
  });
  function hush() { // the hello leaves by itself, but never while she's being read or used
    timer = setTimeout(function () { if (say.matches(':hover, :focus-within')) hush(); else show(false); }, 10000);
  }
  function hello() {
    if (document.documentElement.dataset.open) return setTimeout(hello, 1000); // a popup is open: wait for it to close
    if (!say.hidden) return;
    show(true, 'Hey Priya, I’m Riya!', 'If you ever feel stuck, just click on me. I’m right here.');
    hush();
    try { sessionStorage.setItem('riya-hello', '1'); } catch (e) {}
  }
  show(false);
  if (!seen || onNest) setTimeout(hello, 1500);

  riya.addEventListener('click', function () { show(asks.hidden, 'What do you need?', 'Pick one and I’ll help you.', asks.hidden); });
  box.querySelector('.rh-x').addEventListener('click', function () { show(false); riya.focus(); });
  box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !say.hidden) { show(false); riya.focus(); } });
  document.addEventListener('click', function (e) { if (!say.hidden && !box.contains(e.target)) show(false); });
  box.addEventListener('click', function (e) {
    if (!e.target.closest('[data-now]')) return;
    if (onJourney) { location.href = 'p6-v8' + location.search; return; }
    var part = document.querySelector('.vh-part.is-live'), next = document.querySelector('.p6-next');
    show(false);
    if (next) { window.scrollTo({ top: 0, behavior: how }); next.focus({ preventScroll: true }); return; }
    if (!part) return window.scrollTo({ top: 0, behavior: how }); // nothing is live: the banner on top says what's next
    part.querySelector('details').open = true;
    part.querySelector('summary').focus({ preventScroll: true });
    part.scrollIntoView({ block: 'center', behavior: how });
  });
});
