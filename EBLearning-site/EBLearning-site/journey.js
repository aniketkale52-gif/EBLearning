// What Home (p6-06) and VOICE Today (p6-v8) say at each point of the flow. Loaded after flows.js.
(function () {
  var F = window.flowId, day = /^day2/.test(F) ? 2 : /^day1/.test(F) ? 1 : 0, d1 = day > 0, d4 = /^day4/.test(F), done = d1 ? 'abcd'.indexOf(F.charAt(4) || '-') + 1 : 0; // d1: a class day is open, Day 1 or Day 2
  var desktop = /^p6-d/.test(location.pathname.split('/').pop());
  var HOME = {
    'new': { mood: 'wave', title: desktop ? 'Welcome to APEX' : 'Good morning, Priya', next: 'give your consent to open your first test.', cta: 'Give consent', go: 'p6-g1' },
    ready: { mood: 'thumbsup', title: 'Your first test is open', next: 'take your first test. You can\u2019t fail it.', cta: 'Start my first test', go: 'p6-t1' },
    tested: { mood: 'celebrate', title: 'First test done', next: 'finish Day 0 with Riya before your first class.', cta: 'Start Day 0', go: 'OPEN:riya' },
    day0: { mood: 'happy', title: 'You\u2019re ready for Monday', next: 'join Today\u2019s Class on Mon 12 Jan at 4 pm.', cta: 'Open VOICE', go: 'VOICE' },
    day1: { mood: 'talk', title: 'Your first class starts now', next: 'join Ms Kavya and your batch.', cta: 'Open VOICE', go: 'VOICE' },
    day1d: { mood: 'celebrate', title: 'Day 1 done', next: 'come back tomorrow at 4 pm for Day 2.', cta: 'Open VOICE', go: 'VOICE' },
    day2: { mood: 'talk', title: 'Day 2 starts now', next: 'join Ms Kavya and your batch.', cta: 'Open VOICE', go: 'VOICE' },
    day2d: { mood: 'celebrate', title: 'Day 2 done', next: 'come back tomorrow at 4 pm for Day 3.', cta: 'Open VOICE', go: 'VOICE' }
  };
  var home = HOME[F] || (d1 ? { mood: 'thumbsup', title: 'Day ' + day + ' is going well', next: 'pick up where you left off in VOICE.', cta: 'Open VOICE', go: 'VOICE' } : HOME['new']);
  var early = F === 'new' || F === 'ready', full = d1 && done === 4;

  // VOICE Today: four parts, one after the other.
  var STEPS = day === 2 ? 'voice-tasks?flow=day2' : 'voice-day1?flow=day1';
  var PARTS = [["Today\u2019s Class", 'Join Today\u2019s Class', 'p6-a1'], ['Your Turn', 'Start Your Turn', STEPS + 'a#part-turn'], ['Learn By Yourself', 'Start Learn By Yourself', STEPS + 'b#part-learn'], ['Riya', 'Talk with Riya', STEPS + 'c#part-riya']];
  var now = PARTS[done], J = {
    vMood: full ? 'celebrate' : 'wave', // Riya on the streak card
    badge: d1 ? (day === 2 ? 'Tue 13' : 'Mon 12') + ' Jan \u00b7 Day ' + day + ' of 40' : 'Fri 9 Jan',
    steps: early ? 0 : 1, testNote: F === 'ready' ? 'Open now' : 'Opens after your consent',
    voiceNote: d1 ? 'Day ' + day + ' of 40' : F === 'day0' ? 'Starts 12 Jan' : 'Day 0 is next',
    tag: d1 ? 'In progress' : 'Starts 12 Jan', action: early ? 'See details' : F === 'tested' ? 'Start Day 0' : 'Open VOICE',
    riyaSays: early ? 'Hi Priya, I\u2019m Riya. Your first class is on Monday. Want a 1-minute tour of your dashboard?' : full ? 'You did it, Priya! See you tomorrow at 4 pm.' : d1 ? 'Your batch is waiting, Priya. Shall we go?' : F === 'tested' ? 'Shall we do Day 0 together? It\u2019s only a few small steps.' : 'See you on Monday at 4 pm, Priya.',
    left: F === 'new' ? '2 things left' : '1 thing left', leftWhat: F === 'new' ? 'Consent, face photo' : 'Add your face photo', profileGo: F === 'new' ? 'p6-g1' : 'SOON:The face photo screen comes next.',
    on1: String(day === 1), on2: String(day === 2),
    d1: full || day === 2 ? 'is-done' : d1 ? 'is-today' : 'is-next', d2: day < 2 ? '' : full ? 'is-done' : 'is-today', dayName: 'Day ' + (day || 1), firstTag: day === 2 ? 'Today' : 'First class',
    calNote: day === 2 ? (full ? 'Two ticks! 2 of 2 classes so far.' : '1 of 1 classes so far. Today is number two.') : full ? 'Your first tick! 1 of 1 classes so far.' : 'Your ticks start on Monday. Every class you join gets one.',
    vBadge: d1 ? (full ? 'Day ' + day + ' done' : 'Now \u00b7 ' + [90, 60, 60, 30][done] + ' min') : 'Day 0 done',
    vTitle: !d1 ? 'You\u2019re all set, Priya' : full ? 'What a first day, Priya' : done ? 'Continue: ' + now[0] : day === 2 ? 'Your Day 2 class is live' : 'Your first class is live',
    vText: !d1 ? 'Your first class is on Mon 12 Jan at 4 pm.' : full ? 'You came, you spoke, you did it. See you tomorrow at 4 pm.' : ['Ms Kavya and your batch are waiting for you.', 'You speak, we listen. Take it slow.', 'Short ones, at your own speed.', 'Tell me about your day.'][done],
    vCta: !d1 || full ? 'Back to EduBridge Home' : now[1], vGo: !d1 || full ? 'HOME' : now[2]
  };
  // What each part of the day is about: [topic, words]. Sample words until the real task catalogue is connected.
  var TOPICS = d4 ? [['Order a cup of tea', 'One tea, please. How much is it?'], ['Ask for your own tea', 'Can I have one tea, please?'], ['Lesson 4: Ordering tea', 'Here you go. That\u2019s ten rupees.'], ['Tell me about your day', 'What did you drink today?']]
    : day !== 2 ? [['Who I am', 'My name is Priya. I study commerce.'], ['Talk in your group, then hear yourself', 'I love making tea for my family.'], ['Words, a story and your three sentences', 'Two first days'], ['My three sentences, then yours', 'What did you enjoy today?']]
    : [['Say hello in English', 'Hello, I\u2019m Priya. I\u2019m from Hubballi.'], ['Say it out loud, step by step', 'Good morning. I have an interview at ten.'], ['New words, stories and small puzzles', 'Take an umbrella. It may rain.'], ['A small talk with me', 'Tell me about your day.']];
  // The three small steps on each card, and how many steps wait inside.
  var INSIDE = day === 2 || d4 ? [['Listen', 'Ms Kavya shows you how', 'Try', 'Say it with a partner', 'Speak', 'Say it to your batch'], ['Say words', 'Hear them first', 'Say sentences', 'Together with me', 'Record yourself', 'Nobody is marking you', 6], ['Listen', 'Words, stories and chats', 'Tap', 'Match, fill and put in order', 'Watch', 'One short video', 13], ['Word of the day', 'Say it once', 'You talk', 'I just listen', 'Day done', 'Your streak lights up']]
    : [['Listen', 'Ms Kavya goes first', 'Try', 'Three rounds in pairs', 'Enjoy', 'The Thirsty Crow story'], ['Talk in threes', 'Introduce your partner', 'Answer', 'Your group asks you', 'Hear yourself', 'Only you can hear it', 3], ['Listen', 'Then tell me what you heard', 'Say and write', 'Words and sentences', 'Read', 'A notice and a story', 9], ['My turn first', 'Then your three sentences', 'You talk', 'Three small questions', 'Day done', 'Your streak lights up']];
  INSIDE.forEach(function (x, i) { x.forEach(function (t, k) { J['s' + (i + 1) + k] = t; }); });
  PARTS.forEach(function (p, i) {
    var n = i + 1, state = !d1 ? 'later' : i < done ? 'done' : i === done ? 'now' : 'later';
    J['p' + n] = TOPICS[i][0]; J['q' + n] = TOPICS[i][1];
    J['e' + n] = state === 'done' ? 'is-done' : state === 'now' ? 'is-live is-now' : !d1 && !i ? 'is-live' : '';
    J['m' + n] = state === 'done' ? 'Done' : state === 'now' ? (i ? 'Now' : 'Live now') : !i ? 'At 4 pm' : 'After ' + PARTS[i - 1][0];
    J['g' + n] = state === 'now' ? p[2] : 'SOON:' + (state === 'done' ? 'You\u2019ve done this one today.' : !d1 && !d4 ? 'Opens on Mon 12 Jan at 4 pm.' : 'Opens after ' + (PARTS[i - 1] || PARTS[0])[0] + '.');
  });

  // Stats: every finished thing adds its minutes, minutes spoken and one star.
  var LOG = [[10, 2], [40, 8], [90, 3], [60, 6], [60, 0], [30, 5]]; // first test, Day 0, then the four parts of a day
  // The register. came = the trainer marked her present in Today\u2019s Class; parts = which of the four she finished.
  var ALL = [1, 1, 1, 1], ONE = { came: true, parts: ALL };
  var log = F === 'day4b' ? [ONE, { came: false, parts: [0, 0, 1, 0] }, { came: true, parts: [1, 1, 1, 0] }] : d4 ? [ONE, ONE, ONE] : [ONE, ONE].slice(0, d1 ? day - !full : 0);
  var came = log.filter(function (l) { return l.came; }).length, missed = log.length - came;
  var count = early ? 0 : F === 'tested' ? 1 : 2 + done, min = 0, spoke = 0;
  LOG.slice(0, count).forEach(function (l) { min += l[0]; spoke += l[1]; });
  if (d4 || day === 2) (d4 ? log : [ONE]).forEach(function (l) { l.parts.forEach(function (on, i) { if (on) { min += LOG[i + 2][0]; spoke += LOG[i + 2][1]; count++; } }); });
  var h = Math.floor(min / 60), days = log.length, day0 = count > 1 && !days;
  Object.assign(J, {
    empty: count ? '' : 'is-empty', dayCount: came, days: day0 ? 'Day 0' : came, daysOf: day0 ? '' : '/40', daysLabel: day0 ? 'Done' : 'Days in class',
    hours: h ? h + 'h ' + (min % 60) + 'm' : min + ' min', spoken: spoke, stars: count
  });

  // Journey: 40 days. The next day to do is today, or marked as next.
  var today = d1 || d4, next = days + 1;
  J.jPct = days / 40 * 100;
  J.jSum = d4 || (d1 && !full) ? 'Day ' + next + ' of 40' : days ? days + ' of 40 days done' : 'Starts Mon 12 Jan';
  for (var n = 1; n <= 40; n++) {
    var st = n <= days ? (log[n - 1].came ? 'done' : 'missed') : n > next ? '' : today && !full ? 'today' : 'next';
    J['j' + n] = st && 'is-' + st;
    J['a' + n] = 'Day ' + n + (st ? ', ' + ({ next: 'up next', done: 'you came', missed: 'missed class' }[st] || st) : '');
    J['t' + n] = st === 'today' ? 'VOICE' : 'SOON:' + (st === 'done' || st === 'missed' ? 'You\u2019ve finished Day ' + n + '.' : n === 40 ? 'Day 40 is your Checkpoint with Riya.' : st === 'next' ? 'Day ' + n + ' opens at 4 pm on ' + ['Mon 12', 'Tue 13', 'Wed 14'][n - 1] + ' Jan.' : 'Day ' + n + ' opens after Day ' + (n - 1) + '.');
  }
  J.log = log.concat(today && !full ? [{ came: done > 0, today: true, parts: ALL.map(function (x, i) { return i < done ? 1 : 0; }) }] : []);
  J.came = came; J.missed = missed;
  J.dayHead = !today ? 'Your first day' : 'Your day';
  J.dayCountText = !today ? 'Mon 12 Jan' : done + ' of 4 done';
  // Streak: class days in a row, Monday to Friday.
  J.sTitle = missed ? 'You\u2019re back, Priya!' : days > 1 ? days + ' days in a row' : days ? 'Day 1 is lit!' : d1 ? 'Your streak starts today' : 'Your streak starts on Monday';
  J.sText = missed ? 'So good to see you again. Come today and keep it going.' : days > 1 ? 'You\u2019re on fire, Priya!' : days && !full ? 'Finish your four parts to light up Day 2.' : days ? 'What a start, Priya! Come back tomorrow to keep it going.' : d1 ? 'Finish your four parts to light up your first day.' : 'Come to class and light up your first day, Priya.';
  if (!d1 || full) { // nothing to start right now: say what comes next
    J.vBadge = d4 ? 'Day 4 of 40' : full ? 'Day ' + day + ' done' : 'Day 0 done';
    J.vTitle = d4 ? 'Up next: Today\u2019s Class' : full ? 'Up next: Day ' + (day + 1) : 'Up next: Day 1';
    J.vText = d4 ? 'Day 4 starts at 4 pm with Ms Kavya and your batch.' : full ? (day === 2 ? 'Two days done, Priya! See you tomorrow, Wed 14 Jan at 4 pm.' : 'What a first day, Priya! See you tomorrow, Tue 13 Jan at 4 pm.') : 'Your first class is on Mon 12 Jan at 4 pm.';
    J.vCta = 'See your journey'; J.vGo = 'p6-v9';
  }
  if (d4) { J.g1 = 'SOON:Today\u2019s Class opens at 4 pm.'; }
  window.J = Object.assign(J, home);
})();
