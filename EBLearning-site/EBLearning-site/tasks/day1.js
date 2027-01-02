(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ground = $('.p6-ground'), screen = $('.eb-screen'), task = $('#task'), mid = $('.vh-wiz-mid'), foot = $('.vh-wiz-foot');
  const PARTS = { turn: 'Your Turn', learn: 'Learn By Yourself', riya: 'Riya' }, TINT = { turn: 'is-turn', learn: 'is-learn', riya: 'is-riya' };
  const LIST = {}; $$('template').forEach(t => t.dataset.part && (LIST[t.dataset.part] ||= []).push(t.id.slice(2)));
  const name = id => $('#t-' + id).dataset.name, partOf = id => $('#t-' + id)?.dataset.part;

  // ---------- one page, two layouts
  const phone = matchMedia('(max-width: 767px)');
  const layout = () => {
    ground.classList.toggle('is-phone', phone.matches);
    screen.classList.toggle('eb-mobile', phone.matches); screen.classList.toggle('eb-desktop', !phone.matches);
    refit();
  };
  phone.addEventListener('change', layout); addEventListener('resize', () => refit());

  // ---------- opened from the VOICE dashboard (voice-tasks?flow=day1a#part-turn): finishing a part moves the day on, and leaving goes back to the Nest
  let flow = new URLSearchParams(location.search).get('flow');
  const AFTER = { turn: 'b', learn: 'c', riya: 'd' }; // day1a, day2a and so on: the day stays, the letter moves

  // ---------- what is saved (this browser only)
  let saved = { done: [], pos: {} };
  try { saved = { ...saved, ...JSON.parse(localStorage.voiceDay1 || '{}') }; } catch {}
  const riyaAll = LIST.riya, plan = () => { LIST.riya = riyaAll.filter(i => i !== '57' || saved.plan); }; plan(); // Riya asks how it went only after something was picked
  const save = () => { try { localStorage.voiceDay1 = JSON.stringify(saved); } catch {} };

  let toastT; const toast = m => { const t = $('#toast'); t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, 3500); };

  // ---------- Riya's mouth: she is a still picture until she speaks, then the moving Riya stands in its place
  let lips, live, speaker;
  const fitLips = () => { // talk.webp is 1139 of her own units high and sits 77 to the right; the canvas is 1500 x 1520 with her feet 7.5% up
    if (!speaker) return; const u = Math.min(speaker.offsetHeight, speaker.offsetWidth * 360 / 341) / 1139, foot = speaker.offsetTop + (speaker.offsetHeight + 1139 * u) / 2;
    lips.style.cssText = `width:${1500 * u}px;height:${1520 * u}px;left:${speaker.offsetLeft + speaker.offsetWidth / 2 - 827 * u}px;top:${foot - 1406 * u}px`;
  };
  function mouth(img) {
    speaker = null; if (lips) { lips.hidden = true; lips.classList.remove('is-on'); }
    if (!img?.offsetParent || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!lips) { if (!document.createElement('canvas').getContext('webgl')) return; lips = document.createElement('canvas'); lips.className = 'riya-lips'; lips.setAttribute('aria-hidden', 'true'); }
    speaker = img; img.parentElement.classList.add('has-lips'); img.after(lips); lips.hidden = false; fitLips();
    live ||= Riya(lips, { files: n => `riya/parts/${n}.webp`, start: 'talk', all: false, fps: 30 });
    live.ready.then(() => setTimeout(() => speaker === img && lips.classList.add('is-on'), 60), () => { live = lips = speaker = null; }); // 60 ms: one frame is drawn first
  }

  // ---------- hearing: the computer's own voice, never an online one. No voice = the wave still moves.
  let turn = 0, tick;
  const hush = () => { turn++; mouth(); clearInterval(tick); window.speechSynthesis?.cancel(); player?.pause(); $$('.is-playing').forEach(b => b.classList.remove('is-playing')); };
  const paint = (w, f) => w && [...w.children].forEach((b, i, a) => b.classList.toggle('on', i < Math.round(a.length * f)));
  function say(lines, { btn, wave, rate = 1, lang = 'en', word, line, end, other } = {}) { // other: someone else is talking, so Riya's mouth stays shut
    hush(); if (!other) mouth(btn?.closest('.tk-card')?.querySelector('img') || $('.vh-ask img, .say-riya img', mid)); const me = turn, all = lines.join(' ').split(/\s+/).length, step = 380 / rate;
    const voices = window.speechSynthesis?.getVoices().filter(v => v.localService && v.lang.startsWith(lang)) || [];
    let voice = voices.find(v => /heera|zira|neerja|female/i.test(v.name)) || voices.find(v => v.lang.replace('_', '-') === 'en-IN') || voices[0];
    let l = 0, base = 0, n = 0, t; btn?.classList.add('is-playing');
    const show = () => { word?.(Math.min(n, all - 1)); paint(wave, Math.min(1, (n + 1) / all)); };
    const next = () => {
      if (me !== turn) return; clearInterval(tick);
      if (l === lines.length) { paint(wave, 1); hush(); return end?.(); }
      const words = lines[l].split(/\s+/), i = l++; n = base; base += words.length; line?.(i); show();
      const run = () => { clearInterval(tick); tick = setInterval(() => { if (!(voice && held) && n + 1 < base) { n++; show(); } else if (!voice) next(); else if (++t > words.length + 25) next(); }, step); };
      let held = true; t = 0; run(); // the voice leads: count words ourselves only when it doesn't report them
      if (voice) {
        const u = new SpeechSynthesisUtterance(lines[i]); u.voice = voice; u.lang = voice.lang; u.rate = rate;
        u.onstart = () => { held = false; }; u.onboundary = e => { if (me !== turn || e.name === 'sentence') return; held = true; t = 0; n = base - words.length + lines[i].slice(0, e.charIndex).split(/\s+/).length - 1; show(); run(); };
        u.onend = () => me === turn && l === i + 1 && next(); u.onerror = () => { if (me === turn) voice = null; }; // blocked voice: carry on silently at reading speed
        speechSynthesis.speak(u);
      }
    };
    next();
  }
  window.speechSynthesis?.getVoices();

  // ---------- speaking: recorded in this page only, gone when the task closes, never sent
  let rec, mine, player, kept; // kept: her three sentences, Riya plays them back tonight
  async function listen() {
    const r = rec = { t0: Date.now(), chunks: [] };
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (rec !== r) return s.getTracks().forEach(t => t.stop());
      r.m = new MediaRecorder(s); r.m.ondataavailable = e => r.chunks.push(e.data); r.m.start();
    } catch {} // no mic: the task still works, only "Hear yourself" has nothing to play
  }
  function stopMic() {
    const r = rec; rec = null; if (!r) return null;
    const out = { secs: Math.max(1, Math.round((Date.now() - r.t0) / 1000)), url: null };
    if (r.m) { r.m.onstop = () => { out.url = URL.createObjectURL(new Blob(r.chunks, { type: r.m.mimeType })); r.m.stream.getTracks().forEach(t => t.stop()); }; r.m.stop(); }
    saved.secs = (saved.secs || 0) + out.secs; return out;
  }
  function hearMine(take, btn, wave) {
    hush(); if (!take?.url) return toast('Let this page use your mic and you can hear yourself here.');
    const me = turn; player = new Audio(take.url); btn.classList.add('is-playing'); paint(wave, 0);
    tick = setInterval(() => paint(wave, Math.min(1, player.currentTime / take.secs)), 100);
    player.onended = () => { if (me === turn) { paint(wave, 1); hush(); } }; player.play().catch(hush);
  }

  for (const k of ['thumbsup', 'celebrate', 'talk', 'happy', 'parts/talk', 'parts/skin', 'parts/bits']) new Image().src = `riya/${k}.webp`; // Riya changes face mid-step, so have these ready

  // ---------- the open task
  let id, state, how = {}, pairs = [], timers = [];
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  const set = s => { state = s; $$('[data-in]', task).forEach(e => e.hidden = !e.dataset.in.split(' ').includes(s)); foot.classList.toggle('is-one', $$('.eb-btn', foot).filter(b => !b.hidden).length === 1); foot.classList.toggle('has-quiet', !!$('.eb-btn-ghost:not([hidden])', foot)); mid.scrollTop = 0; };
  const ready = (ok = true) => { $$('[data-act=next].eb-btn-primary', foot).forEach(b => b.disabled = !ok); if (ok) face('thumbsup'); };
  const face = m => { const i = $('.tell img, .say-riya img', mid); if (i) i.src = `riya/${m}.webp`; };
  const hint = m => { const l = $('.line', mid); if (l) return l.dataset.first ??= l.textContent, void (l.textContent = m || l.dataset.first); const e = $('.hint', mid); e.hidden = !m; e.textContent = m || ''; };
  const clean = s => s.replace(/[“”]/g, '').trim();
  const waveBy = b => $('.is-model', b.closest('.tk-stage') || mid);
  const pick = (all, one, c = 'is-sel') => all.forEach(x => { x.classList.toggle(c, x === one); if (x.hasAttribute('aria-pressed')) x.setAttribute('aria-pressed', x === one); });
  // any language: words on small buttons get smaller together (never under 14px), and only then may a word break
  function refit() {
    for (const all of [$$('.v-word', mid), $$('.tk-ptile', mid)]) {
      if (!all.length) continue; const box = all[0].parentElement, over = () => all.some(e => e.scrollWidth > e.clientWidth);
      box.classList.remove('is-tight', 'is-broken'); all.forEach(e => e.style.fontSize = ''); let n = parseFloat(getComputedStyle(all[0]).fontSize);
      const tick = e => { const t = $('span', e); return e.matches('.v-word') && t.offsetLeft + t.offsetWidth > e.clientWidth - 36; }; // room for the "said" tick
      if (over() || all.some(e => e.scrollHeight > e.clientHeight || tick(e))) box.classList.add('is-tight');
      while (over() && n > 14) { n--; all.forEach(e => e.style.fontSize = n + 'px'); }
      if (over()) box.classList.add('is-broken');
    }
    drawPairs(); how.fit?.(); fitLips();
  }
  function drawPairs() {
    const box = $('.tk-match', mid), svg = box && $('svg', box); if (!svg) return; const o = box.getBoundingClientRect();
    svg.innerHTML = pairs.map(([a, b]) => { const p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), x1 = p.right - o.left, y1 = p.top + p.height / 2 - o.top, x2 = q.left - o.left, y2 = q.top + q.height / 2 - o.top, m = (x1 + x2) / 2; return `<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}"/>`; }).join('');
  }
  // fill the gaps: 27 and 31
  function fill(answer, almost, whole, win) {
    const slots = $$('.tk-slot', mid), tray = $$('.tk-tray .tk-chip', mid), put = slots.map(() => null);
    const show = () => slots.forEach((s, i) => { s.classList.toggle('is-full', !!put[i]); s.innerHTML = ''; if (put[i]) { const c = put[i].cloneNode(true); c.className = 'tk-chip is-sel'; c.setAttribute('aria-label', put[i].textContent + ', take it out'); s.append(c); } });
    const take = i => { if (put[i]) { put[i].classList.remove('is-used'); put[i].disabled = false; put[i] = null; } };
    how.clear = () => { put.forEach((_, i) => take(i)); hint(); ready(false); show(); };
    how.click = b => {
      const s = b.closest('.tk-slot'); if (s) { take(slots.indexOf(s)); ready(false); hint(); return show(), true; }
      if (!tray.includes(b)) return; const i = put.indexOf(null); if (i < 0) return true;
      put[i] = b; b.classList.add('is-used'); b.disabled = true; hint();
      if (!put.includes(null)) {
        const off = put.map((c, k) => c.textContent !== answer[k] ? k : -1).filter(k => k >= 0);
        if (off.length) { off.forEach(take); hint(almost); }
        else { show(); $$('.tk-slot .tk-chip', mid).forEach(c => { c.classList.replace('is-sel', 'is-ok'); c.disabled = true; }); foot.querySelector('[data-act=clear]').hidden = true; $('.tk-tray', mid).hidden = true; ready(); hint(win); return say([whole]), true; }
      }
      show(); return true;
    };
  }
  const STORY = ['Ravi wakes up at six.', 'Today is his first day at work.', 'He takes the bus and reaches the office early.', 'A woman smiles and says, welcome, Ravi.', 'He smiles back. It is a good morning.'];
  // lines played one after the other, with "last line again" and slow
  function story(lines) {
    let at = 0; const bar = $('.voice-note', mid), rest = () => { hush(); face('read'); };
    const go = (from, btn, rate = 1) => { face('talk'); say(lines.slice(from), { btn, rate, line: i => { at = from + i; }, end: () => { at = lines.length - 1; ready(); } }); };
    how.click = b => b.classList.contains('is-playing') ? (rest(), true) : b === bar ? (go(0, b), true) : b.matches('.is-back') ? (go(at, b), true) : b.matches('.is-slow') ? (go(0, b, .65), true) : false;
  }
  // a voice message under Riya: play it, then tap the answer: 05 and 39
  function voiceNote({ text, rate = 1, right, playing, title, yes, no }) {
    const img = $('.say-riya img', mid), note = $('.voice-note', mid), words = $$('.word', mid), face = m => img.src = `riya/${m}.webp`; let mood = img.getAttribute('src').match(/(\w+)\.webp/)[1];
    const play = () => { face(playing); say([text], { btn: note, rate, other: playing !== 'talk', end: () => face(mood) }); };
    how.click = b => {
      if (b === note) return b.classList.contains('is-playing') ? (hush(), face(mood)) : play(), true;
      if (!b.matches('.word')) return; const ok = words.indexOf(b) === right; hush();
      $('.line', mid).textContent = ok ? yes : no; $('h1', mid).textContent = ok ? title : 'Listen once more';
      if (!ok) { b.classList.add('is-off'); mood = 'idea'; return play(), true; }
      mood = 'thumbsup'; face(mood); words.forEach(x => { x.disabled = true; x.classList.toggle('is-off', x !== b); }); b.classList.add('is-ok'); b.insertAdjacentHTML('afterbegin', CHECK); ready(); return true;
    };
  }
  // the Say it / Type it switch: 28 and 57
  const sayType = k => { if (rec) { stopMic(); set('ready'); } hush(); $('.say', mid).hidden = k !== 'say'; $('.type', mid).hidden = k !== 'type'; if (k === 'type') $('.type textarea', mid).focus(); };
  // her three sentences stay in this tab only, until it is closed: Riya needs them after the trip through the dashboard
  try { kept = JSON.parse(sessionStorage.voiceDay1Mine || 'null') || undefined; } catch {}
  const keep = (t, tries = 0) => t && setTimeout(async () => { if (!t.url) return tries < 20 && keep(t, tries + 1); const f = new FileReader(); f.onload = () => { try { sessionStorage.voiceDay1Mine = JSON.stringify({ secs: t.secs, url: f.result }); } catch {} }; f.readAsDataURL(await (await fetch(t.url)).blob()); }, 100);
  const span = s => s < 60 ? `${s} second${s === 1 ? '' : 's'}` : `${Math.floor(s / 60)} min ${s % 60} sec`;
  const INIT = {
    '01'() { // any language: long words get smaller, then the picture makes room for the text
      const c = $('.sticker-card', mid), pic = $('img', c);
      const fits = (k, long) => { c.classList.toggle('is-long', long); c.style.setProperty('--k', k); const h = $('h2', c); return c.scrollHeight <= c.clientHeight && h.scrollWidth <= h.clientWidth && h.offsetHeight < 80 * k && !(pic && !pic.hidden && pic.offsetHeight < 56); };
      how.fit = () => { // smaller first, then the speaker moves to the corner; the picture goes and a word splits only when nothing else is left
        const steps = [[1], [.9], [.8], [1, true], [.9, true], [.8, true], [.7, true], [.6, true], [.55, true]]; c.classList.remove('is-split');
        for (const hide of pic ? [false, true] : [false]) { if (pic) pic.hidden = hide; if (steps.some(([k, long = false]) => fits(k, long))) return; }
        c.classList.add('is-split');
      };
      how.fit(); document.fonts.ready.then(() => how.fit?.()); if (pic) pic.onload = () => how.fit?.();
    },
    '02'() {
      const row = $('.v-words', mid), cards = $$('.tk-card, .v-word', mid), said = cards.map(() => false), m = $('.vh-mic', mid), deck = $('.tk-deck', mid), box = $('.deck-mic', mid), takes = []; let at = 0, on = false, heard = false, feel, x0;
      const word = i => cards[i].dataset.say;
      const show = () => {
        cards.forEach((c, i) => { $('.said', c).hidden = !said[i]; if (row) return c.classList.toggle('is-sel', i === at), c.setAttribute('aria-pressed', i === at); c.style.setProperty('--d', Math.max(-2, Math.min(2, i - at))); c.style.zIndex = i === at ? 2 : 1; c.inert = i !== at; });
        const all = said.every(Boolean); box.classList.toggle('is-said', said[at] && !on); box.classList.toggle('is-end', all && !on && !feel); // the question takes the mic's place until it is answered
        if (row) { const w = cards[at].dataset.word;
          $('.line', mid).innerHTML = all ? 'That’s all six. I loved hearing you!' : said[at] ? `Nice! That was “${w}”.` : heard ? 'Bite your lower lip softly and say “vvv”. <img src="mouth-v.svg" alt="">' : said.some(Boolean) ? `Now let’s try “${w}”.` : 'Let’s warm up with some V words!';
          $('.vh-ask img', mid).src = `riya/${all ? 'celebrate' : said[at] ? 'thumbsup' : heard ? 'talk' : 'wave'}.webp`;
        } else { $('.is-prev', mid).disabled = !at; $('.is-next', mid).disabled = at === cards.length - 1; $('.count', mid).textContent = cards[at].dataset.count; }
        m.classList.toggle('is-on', on); m.setAttribute('aria-label', on ? 'I’m done' : `Say ${cards[at].dataset.word}${said[at] ? ' again' : ''}`); $('svg', m).style.display = on ? 'none' : ''; $('i', m).hidden = !on;
        $('.deck-mic b', mid).textContent = on ? 'I’m listening… tap when you’re done' : all ? (feel === 'Hard' ? 'Thanks! We’ll practise this again.' : feel === 'seen' ? 'Tap to say it once more' : feel ? 'Thanks for telling me!' : $('.deck-feel', mid).getAttribute('aria-label')) : said[at] ? 'Tap to say it once more' : row ? `Tap and say “${word(at)}”` : 'Tap and say it';
      };
      // long words: step the size down until the longest word fits the card and the text is at most 2 lines
      how.fit = () => row || cards.forEach(c => { const t = $('h2', c); t.classList.remove('is-tiny'); c.classList.remove('no-riya'); t.style.fontSize = ''; const base = parseFloat(getComputedStyle(t).fontSize); for (const k of [1, .88, .76, .66, .58, .5]) { t.style.fontSize = Math.max(16, base * k) + 'px'; if (t.scrollWidth <= t.clientWidth && t.offsetHeight <= parseFloat(t.style.fontSize) * 2.4) return; } t.classList.add('is-tiny'); c.classList.toggle('no-riya', $('img', c).offsetHeight < 56); });
      const move = i => { if (i < 0 || i >= cards.length) return; if (on) { on = false; stopMic(); } hush(); at = i; heard = false; if (feel) feel = 'seen'; show(); };
      const stop = () => {
        on = false; takes[at] = stopMic(); const from = at; said[at] = true; ready(said.every(Boolean)); show(); const n = said.indexOf(false);
        // the next word comes by itself, but never while they are listening to themselves
        const auto = () => { if (at !== from || on) return; $('.is-playing', mid) ? later(auto, 800) : move(n); }; if (n >= 0) later(auto, 2200);
      };
      how.click = b => {
        if (b.dataset.feel) return feel = b.dataset.feel, show(), m.focus({ preventScroll: true }), true;
        if (b.matches('.is-mine')) return b.classList.contains('is-playing') ? hush() : hearMine(takes[at], b), true;
        if (b.matches('.v-word')) return move(cards.indexOf(b)), heard = true, show(), say([word(at)], { btn: b, rate: .85 }), true;
        if (b.matches('.is-prev')) return move(at - 1), true; if (b.matches('.is-next')) return move(at + 1), true;
        if (b.matches('.is-play')) return b.classList.contains('is-playing') ? hush() : say([word(at)], { btn: b, rate: .85 }), true;
      };
      how.mic = () => { if (on) return stop(); hush(); on = true; listen(); show(); const r = rec; later(() => on && rec === r && stop(), 3000 + 1000 * word(at).split(" ").length); };
      deck?.addEventListener('pointerdown', e => x0 = e.clientX); deck?.addEventListener('pointerup', e => { const d = e.clientX - x0; if (Math.abs(d) > 40) move(at + (d < 0 ? 1 : -1)); });
      show(); how.fit(); document.fonts.ready.then(() => how.fit?.());
    },
    '04'() {
      let w, left = 4;
      how.click = b => {
        if (b.matches('.tk-chip')) { w = b; pick($$('.tk-chip', mid), b); hint(); say([b.textContent]); return true; }
        if (!b.matches('.tk-ptile')) return; if (!w) return hint('Tap a word first. Then its picture.'), true;
        if (b.dataset.word !== w.textContent) return hint(`Not this one yet. Where is the ${w.textContent}?`), true;
        b.classList.add('is-ok'); b.disabled = true; b.setAttribute('aria-label', w.textContent); b.insertAdjacentHTML('beforeend', `${w.textContent}<em>${CHECK}</em>`);
        w.classList.remove('is-sel'); w.classList.add('is-used'); w.disabled = true; w = null; hint(--left ? '' : 'All four. You know these words!'); ready(!left); refit(); return true;
      };
    },
    '05'() { voiceNote({ text: 'sheep', rate: .8, right: 1, playing: 'talk', title: 'You heard it!', yes: 'Yes! “Sheep” has the long “ee”.', no: 'So close! That was “ship”. Hear the long “ee” once more.' }); },
    '06'() { INIT['02'](); },
    '10'() { // Riya says the sentence, each word lights up with her voice
      const img = $('.say-riya img', mid), words = $$('.say-line span', mid), face = m => img.src = `riya/${m}.webp`, light = n => words.forEach((w, i) => w.classList.toggle('is-now', i === n)), rest = () => { light(-1); face(state === 'done' ? 'thumbsup' : 'wave'); };
      how.click = b => {
        if (b.matches('.is-mine')) return b.classList.contains('is-playing') ? hush() : (rest(), hearMine(mine, b)), true;
        if (!b.matches('.is-hear')) return false;
        if (b.classList.contains('is-playing')) return hush(), rest(), true;
        face('talk'); say([$('.say-line', mid).textContent], { btn: b, rate: b.matches('.is-slow') ? .6 : 1, word: light, end: rest }); return true;
      };
      how.start = () => { light(-1); face('happy'); }; how.done = () => { rest(); pick($$('.tk-feel .tk-chip', mid)); };
    },

    '08'() { story(STORY); },
    '14'() { // Riya and the learner say it together
      const img = $('.say-riya img', mid), line = $('.say-line', mid), w = $$('span', line), face = m => img.src = `riya/${m}.webp`, show = n => w.forEach((x, i) => { x.classList.toggle('is-said', i < n); x.classList.toggle('is-now', i === n); });
      how.start = () => { face('talk'); say([line.textContent], { rate: $('[data-seg=slow]', mid).classList.contains('is-on') ? .6 : 1, word: show, end: () => { mine = stopMic(); set('done'); how.done(); } }); };
      how.done = () => { hush(); show(w.length); face('celebrate'); };
      how.seg = () => { if (state === 'doing') { stopMic(); hush(); show(-1); face('wave'); set('ready'); } };
      how.click = b => { if (!b.matches('.is-mine')) return false; return b.classList.contains('is-playing') ? hush() : hearMine(mine, b), true; };
    },
    '18'() {
      const takes = [], ul = $('.takes', mid); let best = 0, clock;
      const show = () => { ul.innerHTML = takes.map((t, i) => `<li class="tk-item ${i === best ? 'is-sel' : ''}"><button type="button" class="tk-round is-play" data-take="${i}" aria-label="Hear take ${i + 1}">${PLAY}</button><span><b>Take ${i + 1}</b><small>${t.secs} second${t.secs > 1 ? 's' : ''}${i === best ? ' · your pick' : ''}</small></span><button type="button" class="tk-round is-star" data-star="${i}" aria-label="Pick take ${i + 1}" aria-pressed="${i === best}">${STAR}</button></li>`).join(''); };
      how.start = () => { const t0 = Date.now(); clock = setInterval(() => $('.secs', mid).textContent = Math.round((Date.now() - t0) / 1000) + ' seconds', 500); timers.push(clock); };
      how.done = t => { clearInterval(clock); $('.secs', mid).textContent = '0 seconds'; takes.push(t); best = takes.length - 1; show(); ready(); set(takes.length < 3 ? 'ready' : 'full'); $('.tk-cta b', mid).textContent = 'Record one more'; $('.tk-cta small', mid).textContent = 'Only if you want to.'; $('.eb-btn-ghost', foot).hidden = true; foot.classList.remove('has-quiet'); };
      how.click = b => b.dataset.take ? (hearMine(takes[b.dataset.take], b), true) : b.dataset.star ? (best = +b.dataset.star, show(), $(`[data-star="${best}"]`, ul).focus(), true) : false;
    },
    '27'() { const s = 'I am at the station. The train is late, so I will call you.'; fill(['am', 'is', 'will'], 'Nearly! The ones that stay are in the right place.', s, 'That’s it. Hear the whole sentence.'); const c = how.click; how.click = b => b.matches('.is-whole') ? (say([$$('.tk-slot.is-full', mid).length === 3 ? s : clean($('.tk-gap', mid).textContent)], { btn: b }), true) : c(b); },
    '31'() { fill(['Sorry,', 'I', 'will', 'be', 'late'], 'Nearly! The ones that stay are in the right place.', 'Sorry, I will be late.', '“Sorry, I will be late.” Clear and polite.'); },
    '33'() {
      let a; pairs = []; const L = $$('[data-a]', mid);
      how.click = b => {
        if (b.dataset.a) { a = b; pick(L, b); hint(); say([b.textContent]); return true; }
        if (!b.dataset.b) return; if (!a) return hint('Tap the words on the left first.'), true;
        if (a.dataset.a !== b.dataset.b) return hint('Not this moment. Try another one.'), true;
        for (const x of [a, b]) { x.classList.remove('is-sel'); x.classList.add('is-ok'); x.disabled = true; }
        pairs.push([a, b]); a = null; drawPairs(); hint(pairs.length === 4 ? 'All four pairs!' : ''); ready(pairs.length === 4); return true;
      };
    },
    '34'() { // tap the steps in order; a second tap takes one out; after a miss the right ones from the start stay
      const all = $$('.step', mid), got = [], show = () => all.forEach(x => { const i = got.indexOf(x); $('em', x).textContent = i < 0 ? '' : i + 1; x.classList.toggle('is-sel', i >= 0); x.setAttribute('aria-pressed', i >= 0); });
      how.click = b => {
        if (!all.includes(b)) return; const i = got.indexOf(b); i < 0 ? got.push(b) : got.splice(i, 1); hint(); face('think');
        if (got.length === all.length) {
          const miss = got.findIndex((x, n) => +x.dataset.n !== n + 1);
          if (miss >= 0) { got.length = miss; face('idea'); hint(miss ? 'Nearly! The ones with a number are right. What comes next?' : 'Good try! What do you do first?'); }
          else { show(); all.forEach(x => { x.classList.replace('is-sel', 'is-ok'); x.style.order = x.dataset.n; x.disabled = true; }); hint('That’s it! Now you’re ready to call.'); ready(); say(got.map(x => $('span', x).textContent)); return true; }
        }
        show(); return true;
      };
    },
    '39'() { voiceNote({ text: 'I am a little nervous. My interview is at ten, so I must leave now.', right: 1, playing: 'think', title: 'You got it!', yes: 'She said, “My interview is at ten.”', no: 'Listen for the word after “my”.' }); },
    '28'() { const ta = $('textarea', mid); how.done = () => ready(); ta.oninput = () => ready(!!ta.value.trim() || state === 'done'); how.seg = sayType; },
    '42'() { how.seg = k => mid.classList.toggle('no-kn', k === 'en'); },
    '44'() { // hear the whole talk, then be Arjun: he says lines 0 and 2, Meena answers with 1 and 3
      const chat = $('.tk-chat', mid), bub = $$('.tk-bub', chat), text = i => $('b', bub[i]).textContent, slow = $('.is-slow', mid); let at = 0;
      const show = n => bub.forEach((b, i) => { b.classList.toggle('is-wait', i > n); b.classList.toggle('is-now', i === n); });
      const riya = (title, line, mood) => { $('h1', mid).textContent = title; $('.tell .line', mid).textContent = line; $('.tell img', mid).src = `riya/${mood}.webp`; };
      const speak = (from, to, end) => say(bub.slice(from, to).map((_, i) => text(from + i)), { rate: slow.classList.contains('is-sel') ? .65 : 1, line: i => show(from + i), end, other: true });
      const heard = () => { hush(); show(3); pick(bub, null, 'is-now'); set('heard'); riya('Arjun asks for help', 'Tap any line to hear it again. Ready to be Arjun?', 'happy'); };
      const turn = (n, line) => { at = n; show(n); set('ready'); riya('You are Arjun now', line, 'happy'); mid.scrollTop = 1e4; }; // the mic stays in view
      set('watch');
      how.listen = () => { chat.classList.remove('is-you'); set('play'); riya('Arjun asks for help', 'Listen to how they talk.', 'talk'); speak(0, 4, heard); }; how.halt = heard;
      how.role = how.again = () => { hush(); chat.classList.add('is-you'); turn(0, 'You need the meeting room. Ask Meena.'); };
      how.done = () => { set('reply'); riya('You are Arjun now', 'Nice! Listen to Meena.', 'thumbsup'); speak(at + 1, at + 2, () => at ? (pick(bub, null, 'is-now'), set('done'), riya('You had a real talk!', 'You asked, and you said thank you.', 'celebrate')) : turn(2, 'She helped you. Say thank you.')); };
      how.click = b => {
        if (b === slow) return b.setAttribute('aria-pressed', b.classList.toggle('is-sel')), state === 'play' && how.listen(), true;
        const i = bub.indexOf(b); if (i < 0) return; if (b.matches('.is-wait') || !/heard|ready|done/.test(state)) return true;
        return say([text(i)], { btn: b, other: true, rate: slow.classList.contains('is-sel') ? .65 : 1 }), true;
      };
    },
    '45'() {
      const ideas = ['“Today I went to…”', '“I felt happy when…”', '“After class I will…”']; let i = 0;
      how.done = () => { set('think'); face('think'); later(() => { set('done'); face('happy'); }, 2200); }; how.again = () => face('wave');
      how.click = b => {
        if (b.matches('.is-idea')) return hint('You could start with ' + ideas[i++ % 3]), true;
        if (!b.matches('.is-pause')) return; const p = mid.classList.toggle('is-paused'); $('.what', mid).textContent = p ? 'Paused. I’ll wait.' : 'I’m listening…'; $('.tk-side em', mid).textContent = p ? 'Go on' : 'Pause'; b.setAttribute('aria-label', p ? 'Go on' : 'Pause'); try { rec?.m?.[p ? 'pause' : 'resume'](); } catch {} return true;
      };
      how.start = () => { face('happy'); mid.classList.remove('is-paused'); hint(); $('.what', mid).textContent = 'I’m listening…'; $('.tk-side em', mid).textContent = 'Pause'; };
    },
    '55'() { const say5 = ['Thank you for telling me. You still came, and that matters.', 'That’s okay. It gets lighter each day.', 'Okay is good. See you tomorrow.', 'Lovely. A little braver every day.', 'So happy for you!'], f = $$('.tk-faces button', mid); move = one => f.forEach(x => { const i = $('img', x), still = i.src.replace(/(-still)?\.webp$/, '-still.webp'); i.src = x === one && !matchMedia('(prefers-reduced-motion: reduce)').matches ? still.replace('-still', '') : still; }); how.click = b => f.includes(b) ? (pick(f, b), move(b), hint(say5[f.indexOf(b)]), ready(), f.indexOf(b) < 2 && face('happy'), true) : false; },
    '56'() { const X = { dinner: ['Tonight, let’s speak English at dinner.', 'At home, about 20 minutes.'], shop: ['Hello, are you open on Sunday?', 'Ask one thing. About 5 minutes.'], family: ['Shall I teach you three words?', 'About 10 minutes.'] }; how.pick = k => { const s = $('.line2', mid); s.hidden = false; $('.phrase span', s).textContent = `“${X[k][0]}”`; hint(X[k][1] + ' I’ll ask you how it went next time.'); ready(); saved.next = k; save(); s.scrollIntoView({ block: 'nearest' }); }; },
    '57'() { // no pick yet (opened by its address): the shop stands in as the sample
      const ASK = { dinner: 'Did you have dinner in English?', shop: 'Did you call the shop?', family: 'Did you teach your family 3 words?' }, X = { did: ['Wow, well done! Want to tell me more?', 'celebrate'], tried: ['Trying counts just as much. Want to tell me more?', 'thumbsup'], not: ['That’s okay. There’s always next time.', 'happy'] };
      $('h1', mid).textContent = ASK[saved.plan] || ASK.shop;
      how.pick = k => { if (rec) stopMic(); hush(); set('ready'); $('.story', mid).hidden = k === 'not'; hint(X[k][0]); ready(); face(X[k][1]); };
      how.seg = sayType; how.start = () => { hint('I’m listening.'); face('happy'); }; how.done = () => { hint('I loved hearing that!'); face('celebrate'); };
    },
    '47'() { INIT['01'](); },
    '66'() { how.start = () => face('happy'); how.done = () => face('celebrate'); },
    '60'() { how.click = b => b.matches('.vh-play') ? (hint('The real video goes here.'), true) : false; },
    '67'() { // shortcut: records the voice only and shows the drawn face; use a real camera once consent and storage are decided
      const lines = { 'Speak slower': 'Good choice. Slow and clear, next time.', 'Look up': 'Good choice. Eyes up, like you’re talking to me.', 'Smile more': 'Good choice. A smile helps your voice too.' };
      how.done = () => { pick($$('.tk-feel .tk-chip', mid)); paint($('.cam-bar', mid), 0); };
      how.feel = b => $$('.tell .line', mid).find(e => e.offsetParent).textContent = lines[b.textContent];
      how.click = b => { if (!b.matches('.is-mine')) return false; return b.classList.contains('is-playing') ? hush() : hearMine(mine, b, $('.cam-bar', mid)), true; };
    },
    '69'() { how.click = b => b.matches('.voice-note') ? (b.classList.contains('is-playing') ? hush() : say(['What did you do after class yesterday?'], { btn: b, rate: 1.7 }), true) : false; how.start = () => face('happy'); how.done = () => face('thumbsup'); },
    // ---------- Day 1 (day1_steps.js, put in by build_day1.py)
    group() { // shortcut: counts the time the mic is on, records nothing; real counting needs to hear whose voice it is
      let t0, clock; const show = s => $$('.secs', mid).forEach(e => e.textContent = span(s)), past = () => Math.max(1, Math.round((Date.now() - t0) / 1000));
      how.mic = () => {
        if (state === 'doing') { clearInterval(clock); const s = past(); saved.secs = (saved.secs || 0) + s; save(); show(s); set('done'); face('celebrate'); return ready(); }
        hush(); t0 = Date.now(); show(0); set('doing'); face('happy'); clock = setInterval(() => show(past()), 500); timers.push(clock);
      };
      how.again = () => face('wave');
    },
    a1() { INIT.group(); }, a2() { INIT.group(); },
    a3() { how.done = () => hint('Now press Hear yourself. That is your voice, in English.'); how.start = () => hint(); },
    b1() {
      const S = ['Meena starts college today.', 'She is nervous, and she sits at the back.', 'A girl says, hi, I am Asha. Meena smiles.', 'Arjun starts work today.', 'He does not know anyone, so he says good morning to all.', 'By lunch, he has two friends.'];
      let n = 0; set('listen'); const b = $('.voice-note', mid);
      const play = () => say(S, { btn: b, end: () => { n++; if (n > 2) return; $('.plays', mid).textContent = `Played ${n} of 2`; if (n === 1) { hint('Once more. Listen for the names.'); later(() => state === 'listen' && n === 1 && !b.matches('.is-playing') && play(), 1200); } else { set('ready'); hint('Who was there? What happened?'); face('happy'); } } });
      how.click = x => x === b ? (b.matches('.is-playing') ? hush() : play(), true) : false;
    },
    cards(riya) { // one tap for all three times. shortcut: the count follows the clock; real counting needs speech recognition
      const C = JSON.parse($('.cards', mid).dataset.cards), again = [], q = s => $('.sticker-card ' + s, mid); let i = 0, clock;
      INIT['01'](); const fit = how.fit;
      const show = open => { const [e, w, k] = C[i]; q('.emo').textContent = riya && !open ? '💭' : e; q('h2').textContent = riya && !open ? k : w; q('h2').lang = riya && !open ? 'kn' : 'en'; q('.tk-round').hidden = riya && !open; q('.tk-note').hidden = riya && !open; q('.tk-note span').textContent = k; $('[data-act=word] span', foot).textContent = i === C.length - 1 ? 'Done' : 'Next word'; fit(); };
      const soon = ms => { const from = i; later(() => i === from && state === 'rate' && next1(), ms); }; // not if they already moved on
      const next1 = () => { hush(); if (++i < C.length) { set('ready'); show(); return hint(`Word ${i + 1} of ${C.length}`); } i = C.length - 1; set('end'); ready(); hint(again.length ? `All eight! Tomorrow we’ll try again: ${again.length > 3 ? again.length + ' words' : again.join(', ')}.` : 'All eight! These are your words now.'); };
      const stop = () => { if (state !== 'doing') return; clearInterval(clock); stopMic(); if (riya) { show(true); $('.after', mid).textContent = 'This is the word.'; soon(1700); } else pick($$('[data-pick]', mid)); set('rate'); };
      how.mic = () => { if (state === 'doing') return stop(); hush(); set('doing'); listen(); const d = $$('.three i', mid); let n = 0; d.forEach(x => x.className = ''); clock = setInterval(() => { if (n < 3) d[n].className = 'on'; if (++n > 3) stop(); }, 1100); timers.push(clock); };
      how.pick = k => { if (k === 'more') again.push(C[i][1]); soon(450); $$('[data-pick]', mid).forEach(b => b.disabled = true); later(() => $$('[data-pick]', mid).forEach(b => b.disabled = false), 460); };
      how.word = () => { if (state === 'doing') { clearInterval(clock); stopMic(); } if (state !== 'rate') again.push(C[i][1]); next1(); }; // a word nobody said comes back tomorrow
      how.forgot = () => { again.push(C[i][1]); show(true); $('.after', mid).textContent = 'That’s okay. We’ll practise it tomorrow.'; set('rate'); say([C[i][1]], { rate: .8 }); soon(2400); };
      show();
    },
    b2() { INIT.cards(); }, c3() { INIT.cards(true); },
    b3() { how.done = t => { kept = t; keep(t); hint('Saved for tonight. Listen as often as you like.'); }; how.start = () => hint(); },
    b4() {
      const f = $('.photo input', mid), img = $('.photo img', mid), ta = $('textarea', mid); let url;
      how.click = b => b.matches('.shot') ? (f.click(), true) : false;
      f.onchange = () => { if (!f.files[0]) return; URL.revokeObjectURL(url); img.src = url = URL.createObjectURL(f.files[0]); img.hidden = false; mid.classList.add('has-photo'); $('.shot span', mid).textContent = 'Take it again'; hint('I can see it. Beautiful!'); ready(); };
      ta.oninput = () => ready(!!ta.value.trim() || !img.hidden); how.seg = sayType;
      if (!phone.matches) $('[data-seg=type]', mid).click(); // a computer has no good camera for a page
    },
    b6() { how.click = b => b.matches('.vh-play') ? (set('ask'), hint('The real video goes here.'), true) : false; how.pick = () => { hint('Lovely. Try it with one person.'); ready(); }; },
    hard() { how.pick = () => { hint('Thank you for telling me. I’ll let Ms Kavya know you need a talk. I won’t share your words.'); face('happy'); }; },
    b8() {
      const ta = $('textarea', mid); ta.oninput = () => ready(!!ta.value.trim() || state === 'done'); how.seg = sayType; how.start = () => hint('I’m listening.'); how.done = () => hint('Thank you for telling me.');
      INIT.hard(); const told = how.pick; how.pick = () => { told(); ready(); };
    },
    bar(text) { const b = $('.voice-note', mid); how.click = x => x === b ? (b.matches('.is-playing') ? hush() : say(text(), { btn: b }), true) : false; },
    c1() { INIT.bar(() => ['Namaskara, Priya! Good evening.', 'How are you today?']); how.start = () => face('happy'); how.done = () => hint('It’s so good to hear you.'); },
    c2() {
      INIT.bar(() => ['My name is Riya.', 'I help people speak English.', 'I am an owl, so I love the night.']); let n = 0;
      how.start = () => face('happy'); how.done = () => { if (++n > 1) return hint('Twice! You sound sure of yourself.'); set('ready'); ready(false); face('happy'); hint('Lovely. Now one more time.'); $('[data-in=ready] .tk-cta small', mid).textContent = 'The second time.'; };
    },
    c4() {
      const Q = ['What did you enjoy today?', 'Who is in your family?', 'What do you want to do tomorrow?']; let n = 0; INIT.bar(() => [Q[n]]); INIT.hard();
      how.start = () => face('happy'); how.done = () => { if (++n > 2) return n = 2, hint('You answered all three. I loved listening.'); set('wait'); ready(false); face('happy'); later(() => { $('h1', mid).textContent = Q[n]; hint(`Question ${n + 1} of 3. Keep talking, I’ll wait.`); face('talk'); set('ready'); }, 1400); };
    },
    c5() {
      const b = $('.voice-note', mid); if (!kept?.url) { b.hidden = true; hint('No recording from today, and that’s okay. Say it now.'); }
      how.click = x => x === b ? (b.matches('.is-playing') ? hush() : hearMine(kept, b), true) : false; how.start = () => face('happy'); how.done = () => hint('Can you hear how far you came today?');
    },
    c6() { $('.mins', mid).textContent = span(saved.secs || 0); },
    end(p) { if (flow) history.replaceState(null, '', location.pathname + '?flow=' + (flow = flow.slice(0, 4) + AFTER[p]) + location.hash); const o = Object.keys(PARTS), nx = flow ? o[o.indexOf(p) + 1] : o.slice(o.indexOf(p) + 1).concat(o).find(k => k !== p && !LIST[k].every(i => saved.done.includes(i))); $('.p-name', mid).textContent = p === 'riya' ? 'Your time with Riya' : PARTS[p]; $('.p-count', mid).textContent = LIST[p].length + ' small steps'; $('.p-next', mid).textContent = nx ? 'Next: ' + PARTS[nx] : 'That’s your whole day!'; $('.p-sub', mid).textContent = nx ? LIST[nx].length + ' short ones' : 'Rest now. See you tomorrow.'; const c = $('[data-act=nextpart]', foot); c.hidden = !nx; how.nextpart = () => start(nx); },
    back(p) { const i = saved.pos[p]; $('.p-next', mid).textContent = name(LIST[p][i]); $('.p-sub', mid).textContent = `${PARTS[p]} · step ${i + 1} of ${LIST[p].length}`; how.resume = () => go(LIST[p][i]); how.restart = () => { saved.pos[p] = 0; go(LIST[p][0]); }; },
    offline() { how.pick = k => go(k); },
  };
  const svg = (d, f = 'none') => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="${f}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const CHECK = svg('<path d="M20 6 9 17l-5-5"/>'), PLAY = svg('<path d="M6 4l14 8-14 8z"/>', 'currentColor'), STAR = svg('<path d="M12 3l2.8 5.700 6.200.9-4.500 4.400 1.100 6.200L12 17.300 6.400 20.200l1.100-6.200L3 9.600l6.200-.9z"/>');

  // ---------- moving around: the address holds the screen, so the phone's back button works
  const go = h => location.hash = h;
  const start = p => go(first(p));
  const first = p => { if (p === 'riya' && saved.next && !saved.pos.riya) { saved.plan = saved.next; delete saved.next; saved.done = saved.done.filter(i => i !== '57'); plan(); save(); } const i = saved.pos[p] || 0; return i > 0 ? 'back-' + p : LIST[p][0]; };
  function next() { const p = partOf(id), l = LIST[p], i = l.indexOf(id) + 1; if (!saved.done.includes(id)) saved.done.push(id); saved.pos[p] = i % l.length; save(); go(i < l.length ? l[i] : 'end-' + p); }
  function route() {
    hush(); if (rec) stopMic(); if (mine?.url && mine !== kept) URL.revokeObjectURL(mine.url); mine = null; timers.forEach(t => { clearTimeout(t); clearInterval(t); }); timers = []; how = {}; pairs = []; $('#toast').hidden = true;
    let [k, p] = location.hash.slice(1).split('-'); const tpl = k && $('#t-' + CSS.escape(k));
    if (k === 'part' && p in PARTS) return location.replace(location.pathname + location.search + '#' + first(p)); // full address: a <base> would send a bare #… elsewhere
    if ((k === 'end' || k === 'back') && !(p in PARTS) || k === 'back' && !saved.pos[p]) k = '';
    const open = !!(k && tpl); $('#home').hidden = open; task.hidden = !open; id = open ? k : null;
    if (!open && flow) return location.replace('../p6-v8?flow=' + flow);
    if (!open) { home(); document.title = 'VOICE · Today'; $('#home').scrollTop = 0; return; }
    p = tpl.dataset.part || p || 'riya'; const l = LIST[p], i = l.indexOf(k), [m, f] = tpl.content.children;
    task.className = 'vh-wiz tk ' + TINT[p]; mid.className = 'vh-wiz-mid'; mid.innerHTML = m.innerHTML; foot.innerHTML = f.innerHTML;
    $$('[data-pick]', mid).forEach(b => b.insertAdjacentHTML('beforeend', `<span data-tick style="flex: none; color: #5B43B5;">${CHECK}</span>`));
    const at = i >= 0 ? i + 1 : k === 'end' ? l.length : saved.pos[p] || 0;
    $('.eb-progress strong', task).textContent = PARTS[p]; $('.eb-progress-top span', task).textContent = i >= 0 ? `Step ${at} of ${l.length}` : k === 'end' ? 'All done' : '';
    $('.vh-prog .eb-steps', task).innerHTML = l.map((_, n) => `<span class="${n < at ? 'is-done' : ''}"></span>`).join('');
    $('.vh-back', task).hidden = i < 1; if (i >= 0) { saved.pos[p] = i; save(); }
    document.title = `VOICE · ${tpl.dataset.name}`; set('ready'); INIT[k]?.(p); refit();
    const t = $$('h1', mid).find(e => e.offsetParent); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
  }
  function home() {
    $$('.day-card').forEach(c => {
      const p = c.dataset.part, l = LIST[p], n = l.filter(i => saved.done.includes(i)).length;
      $$('.eb-steps span', c).forEach((s, i) => { s.hidden = i >= l.length; s.classList.toggle('is-done', i < n); }); $('.eb-steps', c).setAttribute('aria-valuenow', n); $('.eb-steps', c).setAttribute('aria-valuemax', l.length); $('summary', c).textContent = `See all ${l.length}`;
      $$('a', c).forEach(a => { a.parentElement.hidden = !l.includes(a.dataset.id); a.classList.toggle('is-done', saved.done.includes(a.dataset.id)); });
      $('.eb-btn span', c).textContent = saved.pos[p] ? 'Carry on' : n === l.length ? 'Do it once more' : 'Start';
    });
  }
  const mic = {
    start() { hush(); hint0(); set('doing'); listen(); how.start?.(); },
    stop() { const t = stopMic(); mine = t; set('done'); ready(); how.done?.(t); },
  };
  const hint0 = () => $('.hint', mid) && hint();
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-start]'); if (s) return start(s.dataset.start);
    const bub = !e.target.closest('button') && e.target.closest('.tk-bub'), b = bub ? $('button', bub) : e.target.closest('#task button'); if (!b || b.disabled) return;
    if (b.matches('.vh-later')) return go(''); if (b.matches('.vh-back')) { const l = LIST[partOf(id)]; return go(l[l.indexOf(id) - 1]); }
    const act = b.dataset.act;
    if (act === 'next') return next(); if (act === 'home') return go(''); if (act === 'turn') return hush(), set('back'), how.fit?.();
    if (act === 'again') { hush(); set('ready'); return how.again?.(); }
    if (act === 'more') { const x = $('.extra', mid); x.hidden = !x.hidden; if (!x.hidden) { $('textarea', x).focus(); x.scrollIntoView({ block: 'nearest' }); } return; }
    if (act) return how[act]?.();
    if (b.dataset.seg) { $$('[data-seg]', mid).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b); }); return how.seg?.(b.dataset.seg); }
    if (b.dataset.pick) { pick($$('[data-pick]', mid), b); return how.pick(b.dataset.pick, b); }
    if (b.closest('.tk-feel')) return how.feel?.(b), pick($$('.tk-chip', b.closest('.tk-feel')), b);
    if (b.matches('.vh-mic')) return how.mic ? how.mic() : b.classList.contains('is-on') ? mic.stop() : mic.start();
    if (how.click?.(b)) return;
    if (b.matches('.is-mine')) return hearMine(mine, b, $('.is-you', mid));
    if (b.matches('.phrase')) return b.classList.contains('is-playing') ? hush() : say([clean(b.textContent)], { btn: b });
    // every other round button reads out the words next to it
    if (b.matches('.tk-round')) {
      if (b.classList.contains('is-playing')) return hush();
      const box = b.closest('.tk-item,.tk-msg,.tk-save'), row = b.closest('.tk-row'), el = box ? $('b', box) : (row && $('h2', row)) || $('.tk-line', b.closest('.tk-stage') || mid);
      if (box?.matches('.tk-msg')) pick($$('.tk-bub', mid), $('.tk-bub', box), 'is-now');
      if (el) say([clean(el.textContent)], { btn: b, wave: row && !box ? waveBy(b) : null, lang: el.closest('[lang]').lang.slice(0, 2), rate: b.matches('.is-slow') ? .6 : 1 });
    }
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && id) go(''); });
  addEventListener('hashchange', route);
  addEventListener('offline', () => id && partOf(id) === 'riya' && go('offline'));
  layout(); route();
})();
