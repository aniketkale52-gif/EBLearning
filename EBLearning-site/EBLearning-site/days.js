// Journey: one tile per day. Hover shows what is in the day, a click keeps it open; on phones a tap opens a drawer. <voice-days> on p6-v9 and p6-dv9.
(function () {
  // [topic, words]. shortcut: sample topics, replace them when the real VOICE Task Catalogue is connected.
  var DAYS = [
    ["Who I am", "My name is Priya. I study commerce."],
    ["Say hello in English", "Hello, I’m Priya. I’m from Hubballi."],
    ["My home", "I live near the market."],
    ["Order a cup of tea", "One tea, please. How much is it?"],
    ["My day", "I wake up at six and help at home."],
    ["Tell the time", "It’s half past four."],
    ["Things I like", "I like music and cooking."],
    ["My friends", "Asha and I study together."],
    ["At the shop", "Do you have this in blue?"],
    ["Ask the way", "Excuse me, where is the bus stop?"],
    ["On the bus", "One ticket to the station, please."],
    ["Eating out", "Can we see the menu, please?"],
    ["At the bank", "I’d like to open an account."],
    ["At the clinic", "I’ve had a headache since morning."],
    ["The weather", "It looks like rain today."],
    ["Plan a trip", "Shall we take the morning train?"],
    ["Make a phone call", "Hello, may I speak to Ms Kavya?"],
    ["Send a voice note", "Hi, I’ll be there in ten minutes."],
    ["Ask for help", "Could you help me with this, please?"],
    ["Say thank you", "Thank you. That was very kind."],
    ["Invite a friend", "Are you free on Sunday?"],
    ["Share a different view", "I see it a little differently."],
    ["Tell a story", "Something funny happened last week."],
    ["Talk about a film", "I loved the ending. Did you?"],
    ["My college", "I’m in my first year of B.Com."],
    ["What I’m good at", "I’m patient, and I learn quickly."],
    ["My dream", "One day, I want to run my own shop."],
    ["Describe a picture", "In this photo, two people are talking."],
    ["Explain the steps", "First, boil the water. Then add the tea."],
    ["Say what you think", "I think mornings are best for study."],
    ["Work together", "Let’s do this part together."],
    ["Speak to a group", "Good morning, everyone. I’m Priya."],
    ["First day at work", "Good morning. I’m new here."],
    ["Help a customer", "How can I help you today?"],
    ["Talk about an email", "I’ve sent you the details."],
    ["Solve a problem", "Let me check and call you back."],
    ["In a meeting", "Could you say that once more?"],
    ["In an interview", "Let me tell you about myself."],
    ["Get ready for tomorrow", "Let me say that once more."],
    ["Checkpoint with Riya", "Look how far I’ve come!"]
  ];
  // Lucide icons (ISC licence), the same set as the cards on the Nest.
  var ICON = {
    "arrow-right": '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    "check": '<path d="M20 6 9 17l-5-5"/>',
    "headphones": '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    "message-circle-heart": '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/><path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z"/>',
    "mic": '<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
    "presentation": '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
    "minus": '<path d="M5 12h14"/>',
    "x": '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'
  };
  var PHONE = matchMedia('(max-width: 639px)');
  // [name, minutes, icon, what it is]
  var PARTS = [['Today\u2019s Class', 90, 'presentation', 'With Ms Kavya and your batch'], ['Your Turn', 60, 'mic', 'You speak, we listen'],
    ['Learn By Yourself', 60, 'headphones', 'Watch, then say it along'], ['Riya', 30, 'message-circle-heart', 'A short talk about your day']];
  var HOURS = Math.round(PARTS.reduce(function (sum, p) { return sum + p[1]; }, 0) / 6) / 10;
  var MOOD = { done: 'happy', missed: 'wave', today: 'wave', next: 'pointright', '': 'talk' };
  var PILL = { done: 'You came', missed: 'Missed class', today: 'Today', next: 'Up next', '': 'Coming up' };

  function svg(name) { return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON[name] + '</svg>'; }
  function state(n) { return (window.J['j' + n] || '').replace('is-', ''); }
  function colour(n) { return n === 40 ? 'is-p2' : 'is-p1'; } // gold for the Checkpoint
  function finished(log) { return log.parts.reduce(function (a, b) { return a + b; }, 0); }
  function ring(done, all) { // one line that fills up, so it works for any number of parts
    var c = '<circle cx="20" cy="20" r="18" pathLength="100"';
    return '<svg class="vj-ring" aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke-width="3.5" stroke-linecap="round">' + c + '/>' + (done ? c + ' stroke-dasharray="' + done / all * 100 + ' 100"/>' : '') + '</svg>';
  }
  var TICK = '<i class="vj-check">' + svg('check') + '</i>', GAP = '<i class="vj-check is-gap">' + svg('minus') + '</i>';

  function tile(d, i) {
    var n = i + 1, st = state(n), log = window.J.log[i], k = log && finished(log);
    return '<button type="button" class="vj-day ' + colour(n) + (st ? ' is-' + st : '') + '" data-day="' + n + '" aria-expanded="false" aria-label="' + window.J['a' + n] + ', ' + d[0] + (log ? ', ' + k + ' of ' + log.parts.length + ' parts done' : '') + '" style="--row:' + Math.floor(i / 10) + '">' +
      (log ? ring(k, log.parts.length) : '') + '<b>' + n + '</b>' + (st === 'today' ? '' : log && log.came ? TICK : st === 'missed' ? GAP : '') +
      ({ today: log && log.came ? '<i class="vj-pill is-in">' + svg('check') + 'Today</i>' : '<i class="vj-pill">Today</i>', next: '<i class="vj-pill">Next</i>' }[st] || '') + '</button>';
  }
  function key() { // what the marks mean, with her own numbers
    var J = window.J;
    var hint = '<p class="vj-hint">One box is one day. Pick a number to see what\u2019s inside. Day 40 is your Checkpoint with Riya.</p>';
    if (!J.log.length) return hint;
    return hint + '<ul class="vj-key"><li>' + TICK + 'Came to class<b>' + (J.came + (J.log[J.log.length - 1].today && J.log[J.log.length - 1].came ? 1 : 0)) + '</b></li>' +
      (J.missed ? '<li>' + GAP + 'Missed class<b>' + J.missed + '</b></li>' : '') +
      '<li>' + ring(3, 4) + 'How much of the day you finished</li></ul>';
  }
  function inside(n) {
    var d = DAYS[n - 1], st = state(n), last = n === 40, log = window.J.log[n - 1], k = log ? finished(log) : 0;
    var go = n < 3 ? ['p6-v8?flow=day' + n + 'a', 'Open Day ' + n] : st === 'today' ? ['VOICE', 'Open today'] : st === 'missed' ? ['SOON:The class recording opens here.', 'Catch up'] : st === 'done' && k < log.parts.length ? ['SOON:The part you have left opens here.', 'Finish what\u2019s left'] : null;
    var note = st === 'next' ? window.J['t' + n].replace('SOON:', '') : last ? 'A 20-minute talk with Riya, to hear how far you\u2019ve come.' : '';
    return '<div class="vj-top"><span>Day ' + n + (last ? '' : log && (k || st !== 'today') ? ' \u00b7 ' + k + ' of ' + log.parts.length + ' done' : ' \u00b7 ' + HOURS + ' hours') + '</span><em class="is-' + (st || 'later') + '">' + (st === 'done' ? svg('check') : '') + (last ? (st === 'done' ? 'Taken' : 'Not taken yet') : PILL[st]) + '</em>' +
      '<button type="button" class="vj-x" aria-label="Close">' + svg('x') + '</button></div>' +
      '<h3>' + d[0] + '</h3>' +
      '<div class="vj-say"><p><small>' + (st === 'missed' ? 'We missed you!</small><strong>Watch the class and catch up any time.</strong>' : (last ? 'You\u2019ll be able to say' : st === 'done' ? 'You learned to say' : 'You\u2019ll learn to say') + '</small><q>' + d[1] + '</q>') + '</p><img src="riya/' + (last ? 'celebrate' : MOOD[st]) + '.webp" alt=""></div>' +
      (last ? '' : '<ul class="vj-parts">' + PARTS.map(function (p, i) {
        var on = log && log.parts[i], past = log && !log.today;
        var says = on ? (i ? 'Done' : 'You came') : past ? (i ? 'Not done yet' : 'Missed') : p[1] + ' min';
        return '<li class="is-p' + (i + 1) + (on ? ' is-on' : '') + '"><span>' + svg(on ? 'check' : p[2]) + '</span><div><b>' + p[0] + '</b><em>' + p[3] + '</em><small>' + says + '</small></div></li>';
      }).join('') + '</ul>') +
      (note ? '<p class="vj-note">' + note + '</p>' : '') +
      (go ? '<button type="button" class="vj-go" data-go="' + go[0] + '">' + go[1] + svg('arrow-right') + '</button>' : '');
  }

  customElements.define('voice-days', class extends HTMLElement {
    connectedCallback() {
      if (this.firstChild) return;
      var host = this, pop = document.createElement('dialog'), kept = false, open = null;
      this.innerHTML = key() + DAYS.map(tile).join('');
      pop.className = 'vj-pop';

      function hide() {
        if (!open) return;
        open.setAttribute('aria-expanded', 'false'); open = null; kept = false;
        if (pop.open) pop.close(); pop.style.translate = ''; pop.remove();
      }
      function show(b, keep) {
        if (PHONE.matches && !keep) return;
        if (b !== open) {
          hide();
          open = b; b.setAttribute('aria-expanded', 'true');
          var n = +b.dataset.day;
          pop.innerHTML = inside(n); pop.setAttribute('aria-label', 'Day ' + n);
          pop.classList.remove('is-p1', 'is-p2'); pop.classList.add(colour(n));
          pop.classList.toggle('has-go', !!pop.querySelector('.vj-go'));
          b.after(pop); // next to its day, so Tab goes straight into it
          if (PHONE.matches) { kept = true; pop.showModal(); return; } // a drawer: the browser handles focus, Esc and the phone's back button
          pop.setAttribute('open', '');
          // offset sizes, because the laptop page is zoomed
          var mid = b.offsetLeft + b.offsetWidth / 2, left = Math.max(0, Math.min(mid - pop.offsetWidth / 2, host.clientWidth - pop.offsetWidth));
          var r = b.getBoundingClientRect(), below = innerHeight - r.bottom - (innerWidth < 1024 ? 96 : 0), up = below < pop.getBoundingClientRect().height + 16 && r.top - 64 > below;
          pop.style.left = left + 'px';
          pop.style.top = (up ? b.offsetTop - pop.offsetHeight - 12 : b.offsetTop + b.offsetHeight + 12) + 'px';
          pop.style.setProperty('--arrow', mid - left + 'px');
          pop.classList.toggle('is-up', up);
        }
        kept = keep; pop.classList.toggle('is-kept', keep);
        if (keep) pop.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      }
      function dayOf(e) { return e.target.closest('.vj-day'); }

      this.addEventListener('mouseover', function (e) { var b = dayOf(e); if (b && !kept) show(b, false); });
      this.addEventListener('mouseleave', function () { if (!kept) hide(); });
      this.addEventListener('focusin', function (e) { var b = dayOf(e); if (b && b !== open && b.matches(':focus-visible')) show(b, false); });
      document.addEventListener('click', function (e) {
        if (open && !pop.open) hide(); // the phone closed the drawer itself
        var b = host.contains(e.target) && dayOf(e);
        if (b) return b === open && kept ? hide() : show(b, true);
        if (open && e.target.closest('.vj-x')) { b = open; hide(); b.focus({ preventScroll: true }); hide(); return; }
        if (!pop.contains(e.target) || (pop.matches(':modal') && e.target === pop && e.clientY < pop.getBoundingClientRect().top)) hide();
      });
      pop.addEventListener('close', function () { if (open && !pop.open) hide(); });
      // pull the drawer down to close it
      var from = null;
      pop.addEventListener('touchstart', function (e) { from = pop.matches(':modal') && pop.scrollTop <= 0 ? e.touches[0].clientY : null; }, { passive: true });
      pop.addEventListener('touchmove', function (e) { if (from !== null) pop.style.translate = '0 ' + Math.max(0, e.touches[0].clientY - from) + 'px'; }, { passive: true });
      pop.addEventListener('touchend', function () { if (from === null) return; if (parseFloat(pop.style.translate.split(' ')[1]) > 90) hide(); else pop.style.translate = ''; from = null; });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) { var b = open; hide(); if (host.contains(document.activeElement)) { b.focus(); hide(); } } });
    }
  });
})();
