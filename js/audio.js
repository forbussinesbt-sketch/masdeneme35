/* ==========================================================================
   audio.js — Harici dosya gerektirmeyen masal müzik kutusu (Web Audio API)
   Faz 1: neşeli, yumuşak arp tınıları · Faz 2: sıcak, duygusal müzik kutusu
   ========================================================================== */

const STORE_KEY = 'masal-ses-kapali';

let ctx = null;
let master, musicBus, sfxBus, reverb, delay, delayFb;
let started = false;
let muted = localStorage.getItem(STORE_KEY) === '1';
let phase = 'day';
let timer = null;
let nextTime = 0;
let step = 0;
let currentPhase = 'day';
const listeners = new Set();

const LOOKAHEAD = 0.25;
const TICK_MS = 60;

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

/* --------------------------------- Kurulum ------------------------------ */

function makeImpulse(seconds = 2.6, decay = 2.4) {
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function build() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();

  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16;
  comp.ratio.value = 3;
  master.connect(comp).connect(ctx.destination);

  reverb = ctx.createConvolver();
  reverb.buffer = makeImpulse();
  const revGain = ctx.createGain();
  revGain.gain.value = 0.32;
  reverb.connect(revGain).connect(master);

  delay = ctx.createDelay(1);
  delay.delayTime.value = 0.33;
  delayFb = ctx.createGain();
  delayFb.gain.value = 0.28;
  const delayOut = ctx.createGain();
  delayOut.gain.value = 0.22;
  delay.connect(delayFb).connect(delay);
  delay.connect(delayOut).connect(master);

  musicBus = ctx.createGain();
  musicBus.gain.value = 0.55;
  musicBus.connect(master);
  musicBus.connect(reverb);
  musicBus.connect(delay);

  sfxBus = ctx.createGain();
  sfxBus.gain.value = 0.7;
  sfxBus.connect(master);
  sfxBus.connect(reverb);
  return true;
}

/* -------------------------------- Sesler -------------------------------- */

/** Arp teli: üçgen + sinüs, hızlı atak, yumuşak sönüm */
function harp(freq, t, vel = 0.5, len = 1.4, out = musicBus) {
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(Math.min(4200, freq * 6), t);
  lp.frequency.exponentialRampToValueAtTime(Math.max(500, freq * 1.5), t + len);
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  o1.type = 'triangle';
  o2.type = 'sine';
  o1.frequency.value = freq;
  o2.frequency.value = freq * 2;
  const g2 = ctx.createGain();
  g2.gain.value = 0.25;
  o1.connect(lp);
  o2.connect(g2).connect(lp);
  lp.connect(g).connect(out);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel * 0.22, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o1.start(t); o2.start(t);
  o1.stop(t + len + 0.05); o2.stop(t + len + 0.05);
}

/** Müzik kutusu dili: sinüs + uyumsuz kısmi titreşim, çan gibi */
function musicBox(freq, t, vel = 0.5, len = 2.4, out = musicBus) {
  const partials = [[1, 1], [2.0, 0.18], [3.01, 0.12], [5.4, 0.05]];
  const g = ctx.createGain();
  g.connect(out);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel * 0.2, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  for (const [mult, amp] of partials) {
    const o = ctx.createOscillator();
    const pg = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq * mult;
    pg.gain.setValueAtTime(amp, t);
    pg.gain.exponentialRampToValueAtTime(0.0001, t + len / (mult * 0.8));
    o.connect(pg).connect(g);
    o.start(t);
    o.stop(t + len + 0.05);
  }
}

/** Yumuşak pad akoru (gece sıcaklığı) */
function pad(freqs, t, dur, vel = 0.08) {
  const g = ctx.createGain();
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 1200;
  lp.connect(g).connect(musicBus);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(vel, t + dur * 0.35);
  g.gain.linearRampToValueAtTime(0.0001, t + dur);
  freqs.forEach((fq, i) => {
    const o = ctx.createOscillator();
    o.type = i % 2 ? 'sine' : 'triangle';
    o.frequency.value = fq;
    o.detune.value = (i - 1) * 4;
    o.connect(lp);
    o.start(t);
    o.stop(t + dur + 0.05);
  });
}

function bass(freq, t, len = 1.2, vel = 0.5) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vel * 0.16, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + len + 0.05);
}

/* ------------------------------- Besteler ------------------------------- */

// Gündüz: Fa majör, I – vi – IV – V, 8'lik arp (tempo ~96)
const DAY = {
  bpm: 96,
  chords: [
    [53, [65, 69, 72, 77]],  // F
    [50, [62, 65, 69, 74]],  // Dm
    [46, [58, 62, 65, 70]],  // Bb
    [48, [60, 64, 67, 72]]   // C
  ],
  pattern: [0, 1, 2, 3, 2, 1, 2, 3],
  melody: [null, null, 81, null, 79, null, 77, null, 77, null, 74, null, 72, null, null, null,
           74, null, 77, null, 74, null, 70, null, 72, null, 76, null, 79, null, null, null]
};

// Gece: Re minör/Fa majör, vi – IV – I – V, müzik kutusu (tempo ~68)
const NIGHT = {
  bpm: 68,
  chords: [
    [50, [62, 65, 69, 74]],  // Dm
    [46, [58, 62, 65, 70]],  // Bb
    [41, [65, 69, 72, 77]],  // F
    [48, [60, 64, 67, 72]]   // C
  ],
  pattern: [0, 2, 3, 2, 1, 2, 3, 2],
  melody: [81, null, 79, 77, null, null, 74, null, 77, null, 76, 74, null, null, 72, null,
           77, null, 76, 72, null, null, 69, null, 72, null, 74, 76, null, null, null, null]
};

function scheduleStep(t) {
  const song = currentPhase === 'night' ? NIGHT : DAY;
  const barLen = 8;
  const bar = Math.floor(step / barLen) % song.chords.length;
  const pos = step % barLen;
  const [root, tones] = song.chords[bar];
  const beat = 60 / song.bpm / 2;

  if (currentPhase === 'night') {
    if (pos === 0) {
      bass(midi(root), t, beat * 8, 0.55);
      pad(tones.slice(0, 3).map((m) => midi(m - 12)), t, beat * 8, 0.05);
    }
    musicBox(midi(tones[song.pattern[pos]] + 12), t, 0.28 + (pos === 0 ? 0.12 : 0), 2.2);
    const mel = song.melody[step % song.melody.length];
    if (mel) musicBox(midi(mel + 12), t + 0.01, 0.42, 3.2);
  } else {
    if (pos === 0) bass(midi(root - 12), t, beat * 6, 0.6);
    if (pos === 4) bass(midi(root - 5), t, beat * 3, 0.35);
    harp(midi(tones[song.pattern[pos]]), t, 0.38 + (pos % 4 === 0 ? 0.12 : 0), 1.3);
    const mel = song.melody[step % song.melody.length];
    if (mel) harp(midi(mel), t, 0.5, 1.8);
  }
  step++;
  return beat;
}

function tick() {
  if (!ctx) return;
  while (nextTime < ctx.currentTime + LOOKAHEAD) {
    // Faz değişimi yalnızca ölçü başında uygulanır — geçiş müzikal olsun
    if (step % 8 === 0 && currentPhase !== phase) {
      currentPhase = phase;
      step = 0;
    }
    nextTime += scheduleStep(nextTime);
  }
}

function startLoop() {
  if (timer || !ctx) return;
  nextTime = ctx.currentTime + 0.12;
  timer = setInterval(tick, TICK_MS);
  tick();
}
function stopLoop() {
  clearInterval(timer);
  timer = null;
}

/* ------------------------------- Dışa açık ------------------------------ */

export function unlock() {
  if (!ctx && !build()) return;
  if (ctx.state === 'suspended') ctx.resume();
}

/** "Masalı Başlat" ile çağrılır: kilidi açar ve müziği başlatır */
export function start() {
  unlock();
  if (!ctx) return;
  started = true;
  if (!muted) startLoop();
  emit();
}

export function setPhase(p) {
  phase = p;
  if (!timer) currentPhase = p;
}

export function isMuted() { return muted; }
export function isStarted() { return started; }

export function toggleMute() {
  muted = !muted;
  localStorage.setItem(STORE_KEY, muted ? '1' : '0');
  if (!muted) {
    unlock();
    started = true;
  }
  if (ctx) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setTargetAtTime(muted ? 0 : 0.9, t, 0.12);
    if (muted) setTimeout(() => muted && stopLoop(), 400);
    else startLoop();
  }
  emit();
  return muted;
}

export function onChange(fn) {
  listeners.add(fn);
  fn({ muted, started });
}
function emit() { listeners.forEach((fn) => fn({ muted, started })); }

const ready = () => ctx && started && !muted;

/** Sayfa çevirme: kağıt hışırtısı + küçük parıltı */
export function pageTurn() {
  if (!ready()) return;
  const t = ctx.currentTime + 0.01;
  const len = 0.42;
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) {
    const x = i / d.length;
    d[i] = (Math.random() * 2 - 1) * Math.pow(Math.sin(Math.PI * x), 1.6) * (0.6 + 0.4 * Math.random());
  }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 0.8;
  bp.frequency.setValueAtTime(900, t);
  bp.frequency.exponentialRampToValueAtTime(3600, t + len);
  const g = ctx.createGain();
  g.gain.value = 0.32;
  src.connect(bp).connect(g).connect(sfxBus);
  src.start(t);
  const notes = currentPhase === 'night' ? [84, 88, 91] : [89, 93, 96];
  notes.forEach((m, i) => musicBox(midi(m), t + 0.16 + i * 0.07, 0.22, 1.2, sfxBus));
}

/** Sahne 4: dil yere çarptığında BOING! */
export function boing(delaySec = 0) {
  if (!ready()) return;
  const t = ctx.currentTime + delaySec;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const lfo = ctx.createOscillator();
  const lfoG = ctx.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(330, t + 0.12);
  o.frequency.exponentialRampToValueAtTime(110, t + 0.7);
  lfo.frequency.value = 15;
  lfoG.gain.setValueAtTime(40, t);
  lfoG.gain.exponentialRampToValueAtTime(1, t + 0.7);
  lfo.connect(lfoG).connect(o.frequency);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.35, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
  o.connect(g).connect(sfxBus);
  o.start(t); lfo.start(t);
  o.stop(t + 0.8); lfo.stop(t + 0.8);
}

/** Hızlı vınnn / parıltı süpürmesi (sahne 6 ve 8) */
export function whoosh(delaySec = 0, up = true) {
  if (!ready()) return;
  const t = ctx.currentTime + delaySec;
  const len = 0.5;
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / d.length);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = 2.5;
  bp.frequency.setValueAtTime(up ? 500 : 3000, t);
  bp.frequency.exponentialRampToValueAtTime(up ? 4200 : 400, t + len);
  const g = ctx.createGain();
  g.gain.value = 0.5;
  src.connect(bp).connect(g).connect(sfxBus);
  src.start(t);
  [96, 100, 103].forEach((m, i) => musicBox(midi(m), t + 0.2 + i * 0.05, 0.16, 0.8, sfxBus));
}

/** Çizgi roman "PAF!" */
export function paf(delaySec = 0) {
  if (!ready()) return;
  const t = ctx.currentTime + delaySec;
  const len = 0.18;
  const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * len), ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 2400;
  const g = ctx.createGain();
  g.gain.value = 0.7;
  src.connect(lp).connect(g).connect(sfxBus);
  src.start(t);
  harp(midi(84), t + 0.05, 0.4, 0.6, sfxBus);
  harp(midi(91), t + 0.1, 0.35, 0.6, sfxBus);
}

/** Final kutlaması: yükselen altın arpej + çanlar */
export function celebrate() {
  if (!ready()) return;
  const t = ctx.currentTime + 0.02;
  const seq = [65, 69, 72, 77, 81, 84, 89, 93];
  seq.forEach((m, i) => {
    harp(midi(m), t + i * 0.085, 0.55, 2.2, sfxBus);
    musicBox(midi(m + 12), t + i * 0.085 + 0.02, 0.25, 2.4, sfxBus);
  });
  [77, 81, 84, 89].forEach((m, i) => musicBox(midi(m + 12), t + 1 + i * 0.32, 0.3, 3, sfxBus));
}

/* Sekme gizlenince sustur, geri gelince devam et */
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend();
  else if (started && !muted) ctx.resume();
});
