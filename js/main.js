/* ==========================================================================
   main.js — sahne yöneticisi, gezinme (buton / kaydırma / klavye / yıldızlar),
   tema fazı geçişi, perde efekti ve final parçacık kutlaması
   ========================================================================== */

import * as audio from './audio.js';
import s01 from './scenes/scene01.js';
import s02 from './scenes/scene02.js';
import s03 from './scenes/scene03.js';
import s04 from './scenes/scene04.js';
import s05 from './scenes/scene05.js';
import s06 from './scenes/scene06.js';
import s07 from './scenes/scene07.js';
import s08 from './scenes/scene08.js';
import s09 from './scenes/scene09.js';
import s10 from './scenes/scene10.js';

const SCENES = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10];
const N = SCENES.length;
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

const $ = (sel, root = document) => root.querySelector(sel);
const pagesEl = $('#pages');
const bookEl = $('#book');
const prevBtn = $('.nav-btn.prev');
const nextBtn = $('.nav-btn.next');
const countEl = $('.page-count');
const starsEl = $('.progress-stars');
const fillEl = $('.progress-fill');
const soundBtn = $('.sound-btn');
const themeMeta = $('meta[name="theme-color"]');

const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
let reduced = motionQuery.matches;
motionQuery.addEventListener?.('change', (e) => { reduced = e.matches; });

let current = -1;
let busy = false;
let pageCleanup = null;
let stageCleanup = null;

/* ------------------------------ Sahne çizimi ---------------------------- */

const corners = ['tl', 'tr', 'bl', 'br']
  .map((c) => `<svg class="corner ${c}" aria-hidden="true" focusable="false"><use href="#orn-corner"/></svg>`)
  .join('');

function renderPage(scene, index) {
  const page = document.createElement('article');
  page.className = `page scene-${scene.n}`;
  page.dataset.scene = String(scene.n);
  page.setAttribute('aria-roledescription', 'masal sayfası');
  page.setAttribute('aria-label', `Sahne ${scene.n} / ${N}: ${scene.title}`);
  const kicker = index > 0 ? `<div class="kicker">${ROMAN[index]} · ${scene.title}</div>` : '';
  page.innerHTML = `
    <div class="stage-wrap">
      <div class="stage ${scene.tappable ? 'tappable' : ''}" style="--stage-bg:${scene.bg}">${scene.svg()}${scene.replay ? `<button class="replay-btn" type="button" aria-label="Animasyonu tekrar oynat">⟲ ${scene.replay}</button>` : ''}</div>
      <div class="page-caption" aria-hidden="true">${ROMAN[index]}</div>
    </div>
    <div class="text-col">
      ${corners}
      <div class="text-pane" tabindex="-1"><div class="text-inner ${scene.textClass || ''}">${kicker}${scene.text()}</div></div>
    </div>`;
  return page;
}

function context(page, scene) {
  return {
    audio,
    reduced,
    page,
    stage: $('.stage', page),
    replay: () => replayStage(page, scene)
  };
}

function mountStage(page, scene) {
  stageCleanup?.();
  stageCleanup = null;
  if (scene.animate) stageCleanup = scene.animate($('.stage', page), context(page, scene)) || null;
}

function replayStage(page, scene) {
  const stage = $('.stage', page);
  stage.querySelector('svg.scene-svg').outerHTML = scene.svg();
  mountStage(page, scene);
}

/* ------------------------------ Faz / tema ------------------------------ */

function setPhase(phase) {
  if (document.body.dataset.phase !== phase) document.body.dataset.phase = phase;
  audio.setPhase(phase);
  themeMeta?.setAttribute('content', phase === 'night' ? '#1A2B4C' : '#FFF4D9');
}

/* ------------------------------- Gezinme -------------------------------- */

function go(index, { dir, curtain = false, instant = false } = {}) {
  if (index < 0 || index >= N || index === current || busy) return;
  busy = true;
  const direction = dir ?? (index > current ? 1 : -1);
  const scene = SCENES[index];

  const swap = () => {
    const old = pagesEl.querySelector('.page.is-active');
    pageCleanup?.();
    stageCleanup?.();
    pageCleanup = stageCleanup = null;

    const page = renderPage(scene, index);
    setPhase(scene.phase);
    pagesEl.appendChild(page);

    if (old) {
      old.classList.remove('is-active', 'enter-fwd', 'enter-back', 'enter-first');
      old.classList.add(direction > 0 ? 'leave-fwd' : 'leave-back');
      old.setAttribute('aria-hidden', 'true');
      old.inert = true;
      setTimeout(() => old.remove(), reduced || instant ? 0 : 760);
    }
    page.classList.add('is-active', !old || instant ? 'enter-first' : direction > 0 ? 'enter-fwd' : 'enter-back');

    current = index;
    updateUI();
    pageCleanup = scene.mount?.(page, context(page, scene)) || null;
    mountStage(page, scene);
    wirePage(page, scene);

    const hash = index === 0 ? '' : `#sahne-${index + 1}`;
    history.replaceState(null, '', location.pathname + location.search + hash);
    setTimeout(() => { busy = false; }, reduced ? 120 : 620);
  };

  if (!instant) audio.pageTurn();

  if (curtain && !reduced) {
    const el = $('.curtain');
    el.classList.remove('open');
    el.classList.add('closing');
    setTimeout(() => {
      swap();
      el.classList.remove('closing');
      el.classList.add('open');
      setTimeout(() => el.classList.remove('open'), 1300);
    }, 640);
  } else {
    swap();
  }
}

const next = () => (current === 0 ? startTale() : go(current + 1));
const prev = () => go(current - 1);

function startTale() {
  audio.start();
  go(1, { curtain: true, dir: 1 });
}

function updateUI() {
  prevBtn.disabled = current <= 0;
  nextBtn.disabled = current >= N - 1;
  nextBtn.style.visibility = current >= N - 1 ? 'hidden' : '';
  countEl.textContent = `${current + 1} / ${N}`;
  fillEl.style.width = `${(current / (N - 1)) * 100}%`;
  [...starsEl.children].forEach((li, i) => {
    const b = li.firstElementChild;
    b.classList.toggle('done', i < current);
    b.classList.toggle('current', i === current);
    if (i === current) b.setAttribute('aria-current', 'step');
    else b.removeAttribute('aria-current');
  });
}

function wirePage(page, scene) {
  page.querySelector('.replay-btn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    replayStage(page, scene);
  });
  if (scene.tappable) {
    const stage = $('.stage', page);
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('role', 'button');
    stage.setAttribute('aria-label', `${scene.title}: animasyonu tekrar oynatmak için dokun`);
    const handler = (e) => {
      if (scene.tapTarget && !e.target.closest?.(scene.tapTarget) && e.type === 'click') return;
      replayStage(page, scene);
    };
    stage.addEventListener('click', handler);
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { e.preventDefault(); replayStage(page, scene); }
    });
  }
}

/* İlerleme yıldızları */
SCENES.forEach((s, i) => {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button" aria-label="Sahne ${i + 1}: ${s.title}" title="${i + 1}. ${s.title}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#ico-star"/></svg></button>`;
  li.firstElementChild.addEventListener('click', () => {
    if (i === current) return;
    if (current === 0 && i > 0) audio.start();
    go(i);
  });
  starsEl.appendChild(li);
});

prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

/* Eylem düğmeleri (Başlat / Kutla / Baştan Oku) */
pagesEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'start') startTale();
  if (action === 'celebrate') { audio.celebrate(); celebrate(btn); }
  if (action === 'restart') go(0, { dir: -1 });
});

/* Klavye */
document.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = e.target.tagName;
  const interactive = ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || e.target.getAttribute?.('role') === 'button';
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
  else if ((e.key === ' ' || e.code === 'Space') && !interactive) { e.preventDefault(); next(); }
});

/* Parmakla yatay kaydırma */
let touch = null;
bookEl.addEventListener('touchstart', (e) => {
  if (e.touches.length !== 1) { touch = null; return; }
  const t = e.touches[0];
  touch = { x: t.clientX, y: t.clientY, time: Date.now() };
}, { passive: true });
bookEl.addEventListener('touchend', (e) => {
  if (!touch) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touch.x;
  const dy = t.clientY - touch.y;
  const dt = Date.now() - touch.time;
  touch = null;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4 && dt < 900) {
    if (dx < 0) next(); else prev();
  }
}, { passive: true });

/* Ses butonu */
soundBtn.addEventListener('click', () => audio.toggleMute());
audio.onChange(({ muted, started }) => {
  const on = started && !muted;
  soundBtn.textContent = on ? '🔊' : '🔇';
  soundBtn.setAttribute('aria-pressed', String(on));
  soundBtn.setAttribute('aria-label', on ? 'Sesi kapat' : 'Sesi aç');
});

/* ------------------------- Gece gökyüzü katmanı ------------------------- */

(function buildSky() {
  const sky = $('.sky');
  let html = '';
  for (let i = 0; i < 90; i++) {
    const sz = (Math.random() * 2.2 + 0.8).toFixed(1);
    html += `<span class="s-star" style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 100).toFixed(2)}%;--sz:${sz}px;--t:${(2 + Math.random() * 4).toFixed(1)}s;--d:${(Math.random() * -6).toFixed(1)}s"></span>`;
  }
  for (let i = 0; i < 14; i++) {
    html += `<span class="s-fly" style="left:${(Math.random() * 100).toFixed(1)}%;top:${(30 + Math.random() * 70).toFixed(1)}%;--t:${(9 + Math.random() * 10).toFixed(1)}s;--d:${(Math.random() * -12).toFixed(1)}s;--dx:${(Math.random() * 120 - 60).toFixed(0)}px;--dy:${(-40 - Math.random() * 90).toFixed(0)}px"></span>`;
  }
  sky.innerHTML = html;
})();

/* --------------------------- Final kutlaması ---------------------------- */

const canvas = $('.celebrate');
const c2d = canvas.getContext('2d');
let parts = [];
let raf = 0;
let rainUntil = 0;
const COLORS = ['#F2B749', '#FFE39A', '#FFF4D9', '#2D5A46', '#8B5A2B', '#F48FA5', '#D9952B'];

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function spawn(x, y, burst) {
  const r = Math.random();
  const type = r < 0.38 ? 'star' : r < 0.6 ? 'fly' : 'confetti';
  const ang = burst ? -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2 : Math.PI / 2;
  const sp = burst ? 6 + Math.random() * 9 : 1 + Math.random() * 2;
  parts.push({
    type, x, y,
    vx: Math.cos(ang) * sp + (burst ? 0 : (Math.random() - 0.5) * 1.2),
    vy: Math.sin(ang) * sp,
    size: type === 'star' ? 6 + Math.random() * 9 : type === 'fly' ? 2 + Math.random() * 3 : 6 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.25,
    color: type === 'star' ? (Math.random() < 0.7 ? '#F2B749' : '#FFE39A') : COLORS[(Math.random() * COLORS.length) | 0],
    life: 0,
    max: 260 + Math.random() * 160,
    phase: Math.random() * 10
  });
}

function drawStar(ctx, R) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? R * 0.45 : R;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
}

function frame() {
  c2d.clearRect(0, 0, innerWidth, innerHeight);
  const now = performance.now();
  if (now < rainUntil) {
    const n = reduced ? 1 : 3;
    for (let i = 0; i < n; i++) spawn(Math.random() * innerWidth, -20, false);
  }
  parts = parts.filter((p) => p.life < p.max && p.y < innerHeight + 40);
  for (const p of parts) {
    p.life++;
    p.phase += 0.05;
    if (p.type === 'fly') {
      p.vx += Math.cos(p.phase * 1.3) * 0.05;
      p.vy = p.vy * 0.96 + 0.02 + Math.sin(p.phase) * 0.06;
    } else {
      p.vy = Math.min(p.vy + 0.16, p.type === 'star' ? 2.6 : 3.2);
      p.vx *= 0.985;
      p.vx += Math.sin(p.phase) * 0.04;
    }
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    const fade = Math.min(1, (p.max - p.life) / 60);
    c2d.save();
    c2d.globalAlpha = fade;
    c2d.translate(p.x, p.y);
    if (p.type === 'star') {
      c2d.rotate(p.rot);
      c2d.shadowColor = 'rgba(242,183,73,.9)';
      c2d.shadowBlur = 12;
      c2d.fillStyle = p.color;
      drawStar(c2d, p.size);
      c2d.fill();
      c2d.lineWidth = 1.2;
      c2d.strokeStyle = 'rgba(58,38,24,.55)';
      c2d.stroke();
    } else if (p.type === 'fly') {
      const pulse = 0.6 + 0.4 * Math.sin(p.phase * 3);
      const g = c2d.createRadialGradient(0, 0, 0, 0, 0, p.size * 5);
      g.addColorStop(0, `rgba(255,236,170,${0.95 * pulse})`);
      g.addColorStop(0.3, `rgba(242,183,73,${0.5 * pulse})`);
      g.addColorStop(1, 'rgba(242,183,73,0)');
      c2d.fillStyle = g;
      c2d.beginPath();
      c2d.arc(0, 0, p.size * 5, 0, Math.PI * 2);
      c2d.fill();
    } else {
      c2d.rotate(p.rot);
      c2d.scale(1, Math.cos(p.phase * 2.2));
      c2d.fillStyle = p.color;
      c2d.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    }
    c2d.restore();
  }
  if (parts.length || now < rainUntil) raf = requestAnimationFrame(frame);
  else { raf = 0; c2d.clearRect(0, 0, innerWidth, innerHeight); }
}

function celebrate(origin) {
  sizeCanvas();
  const r = origin.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const count = reduced ? 40 : 140;
  for (let i = 0; i < count; i++) spawn(cx, cy, true);
  rainUntil = performance.now() + (reduced ? 1500 : 4200);
  document.body.classList.add('celebrating');
  setTimeout(() => document.body.classList.remove('celebrating'), 6000);
  if (!raf) raf = requestAnimationFrame(frame);
}
addEventListener('resize', () => { if (raf) sizeCanvas(); });

/* -------------------------------- Açılış -------------------------------- */

const m = location.hash.match(/sahne-(\d+)/);
const startIndex = m ? Math.min(Math.max(parseInt(m[1], 10) - 1, 0), N - 1) : 0;
go(startIndex, { instant: true });
