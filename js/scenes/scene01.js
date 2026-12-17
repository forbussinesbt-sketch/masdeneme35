/* Sahne 1 — Masal Kapağı */
import { C, st, bleed, svg, abi, bekir, sparkle, starShape, star5 } from './shared.js';

function rays(cx, cy, n = 16, len = 420) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const w = 0.07;
    d += `M${cx} ${cy} L${(cx + Math.cos(a - w) * len).toFixed(1)} ${(cy + Math.sin(a - w) * len).toFixed(1)} L${(cx + Math.cos(a + w) * len).toFixed(1)} ${(cy + Math.sin(a + w) * len).toFixed(1)}Z `;
  }
  return d;
}

function vine() {
  const leaf = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.4" transform="rotate(${r} ${x} ${y})" fill="${C.greenL}" ${st(1.6)}/>`;
  return `<g class="sway-slow">
    <path d="M58 600 C84 548 140 566 150 522 C158 488 128 470 110 486 C98 498 112 514 124 504" fill="none" stroke="${C.green}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M86 560 C70 530 84 506 100 500" fill="none" stroke="${C.green}" stroke-width="2.4" stroke-linecap="round"/>
    ${leaf(76, 574, -50)}${leaf(118, 548, -20)}${leaf(148, 540, 70)}${leaf(92, 520, -70)}${leaf(140, 500, 30)}
    <circle cx="124" cy="504" r="4" fill="${C.gold}" ${st(1.4)}/>
    <path d="${star5(100, 500, 6)}" fill="${C.goldL}" ${st(1.2)}/>
  </g>`;
}

function cornerSwirl() {
  return `<path d="M50 100 C50 60 60 50 100 50 M64 114 C58 82 78 64 112 64 M80 80 c12 -6 22 4 14 12 c-6 6 -14 0 -9 -5" fill="none" stroke="${C.goldD}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="6" fill="${C.gold}" ${st(1.6)}/>`;
}

export default {
  n: 1,
  phase: 'day',
  title: 'Masal Kapağı',
  bg: '#FBEBC8',
  textClass: 'cover-text',

  svg() {
    const floaters = [
      [118, 132, 12, 0], [690, 118, 14, 0.6], [168, 300, 9, 1.2], [640, 280, 10, 0.3],
      [250, 96, 8, 1.7], [560, 90, 9, 2.2], [104, 420, 10, 0.9], [708, 410, 11, 1.5],
      [330, 176, 6, 2.4], [478, 160, 7, 0.4], [214, 210, 7, 2], [598, 204, 6, 1.1]
    ];
    const stars = floaters.map(([x, y, r, d], i) =>
      `<g class="float" style="--d:${d}s;--t:${5 + (i % 3)}s">${i % 2 ? sparkle(x, y, r * 1.6, { d, fill: C.gold }) : starShape(x, y, r, { d, fill: C.gold })}</g>`
    ).join('');
    const rise = Array.from({ length: 12 }, (_, i) =>
      `<circle class="s1-rise" style="--d:${(i * 0.42).toFixed(2)}s;--x:${((i % 5) - 2) * 14}px" cx="${330 + ((i * 37) % 140)}" cy="${380 - (i % 3) * 6}" r="${2 + (i % 3)}" fill="${i % 2 ? C.goldL : C.gold}"/>`
    ).join('');

    return svg(1, 'Altın çerçeveli masal kapağı: ışık saçan açık bir kitabın sayfalarından abi ve kardeş el sallıyor, etrafta yıldızlar süzülüyor.', `
      <defs>
        <radialGradient id="s1-bg" cx="50%" cy="58%" r="70%">
          <stop offset="0" stop-color="#FFF8E6"/><stop offset=".65" stop-color="#FBEBC8"/><stop offset="1" stop-color="#F0D49C"/>
        </radialGradient>
        <radialGradient id="s1-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#FFF6D0" stop-opacity="1"/><stop offset=".35" stop-color="${C.gold}" stop-opacity=".55"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="s1-page" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFFBEF"/><stop offset="1" stop-color="#F4E1B6"/>
        </linearGradient>
      </defs>

      ${bleed('url(#s1-bg)')}
      <g class="s1-rays-wrap" opacity=".55"><path class="s1-rays" d="${rays(400, 380)}" fill="${C.gold}" opacity=".22"/></g>
      <circle class="glow-pulse" cx="400" cy="380" r="250" fill="url(#s1-glow)"/>

      <!-- Süslü altın çerçeve -->
      <rect x="34" y="24" width="732" height="592" rx="28" fill="none" stroke="${C.gold}" stroke-width="7"/>
      <rect x="34" y="24" width="732" height="592" rx="28" fill="none" stroke="${C.ink}" stroke-width="1.4" opacity=".5"/>
      <rect x="52" y="42" width="696" height="556" rx="18" fill="none" stroke="${C.goldD}" stroke-width="1.6" stroke-dasharray="1 7" stroke-linecap="round"/>
      ${cornerSwirl()}
      <g transform="translate(800 0) scale(-1 1)">${cornerSwirl()}</g>
      <g transform="translate(0 640) scale(1 -1)">${cornerSwirl()}</g>
      <g transform="translate(800 640) scale(-1 -1)">${cornerSwirl()}</g>
      <g transform="translate(400 26)">
        <circle r="24" fill="${C.cream}" stroke="${C.gold}" stroke-width="5"/>
        <path class="spin-slow" d="${star5(0, 0, 15)}" fill="${C.gold}" ${st(1.6)}/>
      </g>
      ${vine()}
      <g transform="translate(800 0) scale(-1 1)">${vine()}</g>

      ${stars}

      <!-- Açılmış parlayan masal kitabı -->
      <g class="s1-book">
        <path d="M400 492 C350 462 262 460 176 482 L170 372 L194 360 L200 462 C270 440 350 442 400 474 C450 442 530 440 600 462 L606 360 L630 372 L624 482 C538 460 450 462 400 492Z" fill="${C.wood}" ${st(2.6)}/>
        <path d="M184 478 C262 458 350 460 400 488 C450 460 538 458 616 478" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".8"/>
        <path d="M200 466 C270 446 350 448 400 480 M600 466 C530 446 450 448 400 480" fill="none" stroke="${C.creamD}" stroke-width="3"/>
        <path d="M400 474 C350 444 270 442 200 462 L196 360 C268 338 350 342 400 372Z" fill="url(#s1-page)" ${st(2.4)}/>
        <path d="M400 474 C450 444 530 442 600 462 L604 360 C532 338 450 342 400 372Z" fill="url(#s1-page)" ${st(2.4)}/>
        <path d="M400 372 L400 474" ${st(2)}/>
        <g fill="none" stroke="${C.wood}" stroke-width="2" stroke-linecap="round" opacity=".45">
          <path d="M228 398 C270 386 330 388 372 404 M228 414 C270 402 330 404 372 420 M228 430 C266 420 310 420 340 430"/>
          <path d="M428 404 C470 388 530 386 572 398 M428 420 C470 404 530 402 572 414 M460 432 C500 420 540 420 572 430"/>
        </g>
        <path d="${star5(358, 436, 7)}" fill="${C.gold}" ${st(1.2)}/>
        <path d="${star5(440, 446, 6)}" fill="${C.gold}" ${st(1.2)}/>
      </g>
      ${rise}

      <!-- Kitaptan fırlayan kahramanlar -->
      <ellipse cx="300" cy="350" rx="34" ry="6" fill="${C.ink}" opacity=".14"/>
      <ellipse cx="508" cy="352" rx="28" ry="5" fill="${C.ink}" opacity=".14"/>
      <g class="s1-pop" style="--d:.35s">${abi({ x: 300, y: 350, s: 0.6, arms: [8, 150], cls: 'wave-r', head: { face: 'smile' } })}</g>
      <g class="s1-pop" style="--d:.6s">${bekir({ x: 508, y: 352, s: 0.64, arms: [150, 150], cls: 'cheer', head: { face: 'grin' } })}</g>

      <!-- Kurdele -->
      <g transform="translate(400 548)"><g class="s1-ribbon">
        <path d="M-196 -8 L-150 -8 L-150 26 L-196 26 L-180 9Z" fill="${C.greenD}" ${st(2.2)}/>
        <path d="M196 -8 L150 -8 L150 26 L196 26 L180 9Z" fill="${C.greenD}" ${st(2.2)}/>
        <path d="M-164 -20 Q0 -34 164 -20 L164 18 Q0 4 -164 18Z" fill="${C.green}" ${st(2.6)}/>
        <path d="M-156 -13 Q0 -27 156 -13 M-156 11 Q0 -3 156 11" fill="none" stroke="${C.gold}" stroke-width="1.4" stroke-dasharray="3 5" opacity=".8"/>
        <text x="0" y="6" text-anchor="middle" class="title-font" font-style="italic" font-weight="700" font-size="25" fill="${C.cream}">Kadir &amp; Bekir</text>
      </g></g>
    `);
  },

  text() {
    return `
      <svg class="flourish reveal" style="--i:0" viewBox="0 0 160 18" aria-hidden="true">
        <path d="M4 9 H62 M98 9 H156" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M80 1 l2.4 5.4 5.8.6 -4.4 3.9 1.3 5.7 -5.1 -3 -5.1 3 1.3 -5.7 -4.4 -3.9 5.8 -.6z" fill="currentColor"/>
      </svg>
      <h1 class="reveal" style="--i:1">İyi ki Doğdun Abim!</h1>
      <p class="subtitle reveal" style="--i:2">Bir varmış, bir yokmuş… Tamamen tarafsız (!) bir kardeş masalı.</p>
      <div class="reveal" style="--i:3"><button class="btn-gold" type="button" data-action="start">Masalı Başlat ✨</button></div>`;
  }
};
