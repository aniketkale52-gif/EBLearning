// What Home (p6-06) and VOICE Today (p6-v8) say at each point of the flow. Loaded after flows.js.
(function () {
  var F = window.flowId, d1 = /^day1/.test(F), done = { day1a: 1, day1b: 2, day1c: 3, day1d: 4 }[F] || 0;
  var desktop = /^p6-d/.test(location.pathname.split('/').pop());
  var HOME = {
    'new': { title: desktop ? 'Welcome to APEX' : 'Good morning, Priya', next: 'give your consent and add your documents to open your first test.', cta: 'Give consent', go: 'p6-g1' },
    ready: { title: 'Your first test is open', next: 'take your first test. You can\u2019t fail it.', cta: 'Start my first test', go: 'p6-t1' },
    tested: { title: 'First test done', next: 'finish Day 0 with Riya before your first class.', cta: 'Start Day 0', go: 'OPEN:riya' },
    day0: { title: 'You\u2019re ready for Monday', next: 'join Today\u2019s Class on Mon 12 Jan at 4 pm.', cta: 'Open VOICE', go: 'VOICE' },
    day1: { title: 'Your first class starts now', next: 'join Ms Kavya and your batch.', cta: 'Open VOICE', go: 'VOICE' },
    day1d: { title: 'Day 1 done', next: 'come back tomorrow at 4 pm for Day 2.', cta: 'Open VOICE', go: 'VOICE' }
  };
  var home = HOME[F] || (d1 ? { title: 'Day 1 is going well', next: 'pick up where you left off in VOICE.', cta: 'Open VOICE', go: 'VOICE' } : HOME['new']);
  var early = F === 'new' || F === 'ready', full = F === 'day1d';

  // VOICE Today: four parts, one after the other.
  var PARTS = [["Today\u2019s Class", 'Join Today\u2019s Class', 'p6-a1'], ['Your Turn', 'Start Your Turn', 'p6-a2'], ['Learn By Yourself', 'Start Learn By Yourself', 'p6-a3'], ['Riya', 'Talk with Riya', 'p6-a4']];
  var now = PARTS[done], J = {
    badge: d1 ? 'Mon 12 Jan \u00b7 Day 1 of 40' : 'Fri 9 Jan',
    days: full ? 1 : 0, hours: full ? 3 : 0, spoken: full ? 14 : 0, stars: full ? 4 : 0,
    steps: early ? 0 : 1, testNote: F === 'ready' ? 'Open now' : 'Opens after your documents',
    voiceNote: d1 ? 'Day 1 of 40' : F === 'day0' ? 'Starts 12 Jan' : 'Day 0 is next',
    tag: d1 ? 'In progress' : 'Starts 12 Jan', action: early ? 'See details' : F === 'tested' ? 'Start Day 0' : 'Open VOICE',
    riyaSays: early ? 'Hi Priya, I\u2019m Riya. Your first class is on Monday. Want a 1-minute tour of your dashboard?' : full ? 'You did it, Priya! See you tomorrow at 4 pm.' : d1 ? 'Your batch is waiting, Priya. Shall we go?' : F === 'tested' ? 'Shall we do Day 0 together? It\u2019s only a few small steps.' : 'See you on Monday at 4 pm, Priya.',
    left: F === 'new' ? '3 things left' : '1 thing left', leftWhat: F === 'new' ? 'Consent, documents, face photo' : 'Add your face photo', profileGo: F === 'new' ? 'p6-g1' : 'SOON:The face photo screen comes next.',
    d1: full ? 'is-done' : d1 ? 'is-today' : 'is-next', calNote: full ? 'Your first tick! 1 of 1 classes so far.' : 'Your ticks start on Monday. Every class you join gets one.',
    vBadge: d1 ? (full ? 'Day 1 done' : 'Day 1 of 40 \u00b7 ' + done + ' of 4 done') : 'Day 0 done',
    vTitle: !d1 ? 'You\u2019re all set, Priya' : full ? 'What a first day, Priya' : done ? 'Next: ' + now[0] : 'Your first class is live',
    vText: !d1 ? 'Your first class is on Mon 12 Jan at 4 pm.' : full ? 'You came, you spoke, you did it. See you tomorrow at 4 pm.' : ['Ms Kavya and your batch are waiting for you.', 'You speak, we listen. Take it slow.', 'One short lesson to watch in your own time.', 'Tell me about your day.'][done],
    vCta: !d1 || full ? 'Back to EduBridge Home' : now[1], vGo: !d1 || full ? 'HOME' : now[2]
  };
  PARTS.forEach(function (p, i) {
    var n = i + 1, state = !d1 ? 'later' : i < done ? 'done' : i === done ? 'now' : 'later';
    J['e' + n] = state === 'done' ? 'is-done' : state === 'now' || (!d1 && !i) ? 'is-live' : i > 1 ? 'is-self' : '';
    J['m' + n] = state === 'done' ? 'Done' : state === 'now' ? (i ? 'Next' : 'Live now') : !d1 && !i ? 'First class' : '';
    J['g' + n] = state === 'now' ? p[2] : 'SOON:' + (state === 'done' ? 'You\u2019ve done this one today.' : !d1 ? 'Opens on Mon 12 Jan at 4 pm.' : 'Opens after ' + PARTS[i - 1][0] + '.');
  });
  window.J = Object.assign(J, home);
})();
