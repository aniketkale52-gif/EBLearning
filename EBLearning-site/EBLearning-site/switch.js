// Shows the phone or desktop design of the same screen, by window width.
(function () {
  var PAIRS = [ // [phone, desktop]
    ['p6-r01', 'p6-dr01'], ['p6-r04', 'p6-dr02'], ['p6-r05', 'p6-dr03'], ['p6-r02', 'p6-dr04'], ['p6-r03', 'p6-dr05'],
    ['p6-06', 'p6-d06'], ['p6-p1', 'p6-dp1'], ['p6-me', 'p6-dme'], ['p6-07', 'p6-d07'], ['p6-08', 'p6-d01'],
    ['p6-c1', 'p6-dc1'], ['p6-c3', 'p6-dc3'], ['p6-c4', 'p6-dc4'], ['p6-c2', 'p6-dc2'],
    ['p6-c5', 'p6-dc5'], ['p6-c6', 'p6-dc6'], ['p6-c7', 'p6-dc7'], ['p6-c8', 'p6-dc8']
  ];
  // Desktop-only sign-up steps (ID upload, check details) fall back to the nearest phone step.
  var PHONE_ONLY_FALLBACK = { 'p6-dr06': 'p6-r05', 'p6-dr07': 'p6-r05' };
  var BREAK = 1024; // below this the phone design is shown
  var here = location.pathname.split('/').pop().replace(/\.html$/, '');
  function target() {
    var phone = window.innerWidth < BREAK;
    for (var i = 0; i < PAIRS.length; i++) {
      if (PAIRS[i][1] === here && phone) return PAIRS[i][0];
      if (PAIRS[i][0] === here && !phone) return PAIRS[i][1];
    }
    var m = here.match(/^p6-(d?)([agtv]\d[bc]?)$/); // consent, test, VOICE: p6-v1 (phone) and p6-dv1 (desktop)
    if (m && phone === !!m[1]) return 'p6-' + (phone ? '' : 'd') + m[2];
    if (phone && PHONE_ONLY_FALLBACK[here]) return PHONE_ONLY_FALLBACK[here];
    return null;
  }
  var isDesktopPage = /^p6-d/.test(here);
  // Laptops (1024-1439px): shrink the 1440 design to fit instead of squeezing its columns.
  function fit() {
    if (!isDesktopPage || !document.body) return;
    var z = Math.min(1, document.documentElement.clientWidth / 1440); // clientWidth: leaves room for the scrollbar
    document.body.style.zoom = z;
    document.documentElement.style.setProperty('--zoom', z);
  }
  function go() { var t = target(); if (t) location.replace(t + location.search + location.hash); else fit(); }
  go();
  document.addEventListener('DOMContentLoaded', fit);
  var timer; window.addEventListener('resize', function () { clearTimeout(timer); timer = setTimeout(go, 250); });
  // site.css fades in the glass behind the sticky top bar once the page is scrolled.
  function mark() { document.documentElement.classList.toggle('is-scrolled', window.scrollY > 4); }
  window.addEventListener('scroll', mark, { passive: true });
  mark();
  document.write('<meta name="viewport" content="width=device-width, initial-scale=1"><script src="look.js"><\/script>');
})();
