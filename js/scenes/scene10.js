/* Sahne 10 — Final: Tartışmaya Kapalı Gerçek */
import { C, st, bleed, svg, abi, bekir, starField, star5, sparkle, duskFilter, paras } from './shared.js';

function lantern() {
  return `
    <g id="fener-isigi" class="fener-isigi">
      <circle class="flicker" cx="214" cy="318" r="300" fill="url(#s10-lamp)"/>
      <circle class="flicker" style="animation-duration:1.9s" cx="214" cy="318" r="70" fill="url(#s10-core)"/>
    </g>
    <path d="M168 522 V282 Q168 258 192 258 H222" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round"/>
    <path d="M168 522 V282 Q168 258 192 258 H222" fill="none" stroke="${C.woodD}" stroke-width="7" stroke-linecap="round"/>
    <path d="M150 522 L168 500 L186 522" fill="none" stroke="${C.woodD}" stroke-width="6" stroke-linecap="round"/>
    <g class="s10-swing">
      <path d="M214 258 V280" stroke="${C.ink}" stroke-width="2.6"/>
      <circle cx="214" cy="282" r="5" fill="none" stroke="${C.goldD}" stroke-width="2.4"/>
      <path d="M194 298 L200 286 H228 L234 298Z" fill="${C.goldD}" ${st(2.2)}/>
      <rect x="196" y="298" width="36" height="46" rx="4" fill="#FFE9A8" fill-opacity=".92" ${st(2.4)}/>
      <g class="s4-flame"><path d="M214 336 C204 326 207 312 214 300 C221 312 224 326 214 336Z" fill="${C.gold}" ${st(1.4)}/>
        <path d="M214 332 C210 326 211 318 214 312 C217 318 218 326 214 332Z" fill="#fff"/></g>
      <path d="M214 298 V344 M196 321 H232" stroke="${C.goldD}" stroke-width="2.4"/>
      <path d="M192 344 H236 L230 354 H198Z" fill="${C.goldD}" ${st(2.2)}/>
      <path d="M200 302 C199 312 199 324 201 336" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    </g>`;
}

function kid(kind, s) {
  return kind === 'abi'
    ? abi({ s, arms: [140, 150], cls: 'cheer', head: { face: 'happy' }, breathe: false })
    : bekir({ s, arms: [150, 140], cls: 'cheer', head: { face: 'happy' }, breathe: false });
}

export default {
  n: 10,
  phase: 'night',
  title: 'Tartışmaya Kapalı Gerçek',
  bg: '#14233F',

  svg() {
    const fireflies = Array.from({ length: 14 }, (_, i) => {
      const x = 60 + ((i * 53) % 680), y = 250 + ((i * 71) % 260);
      return `<g transform="translate(${x} ${y})"><g class="s10-fly" style="--d:${(i * -1.1).toFixed(1)}s;--t:${(7 + (i % 5)).toFixed(1)}s;--x:${((i % 5) - 2) * 22}px;--y:${-30 - (i % 4) * 16}px">
        <circle r="9" fill="url(#s10-firefly)"/><circle r="2.4" fill="#FFF4D9"/></g></g>`;
    }).join('');
    const extra = Array.from({ length: 22 }, (_, i) => {
      const x = 30 + ((i * 97) % 740), y = 30 + ((i * 61) % 230);
      return `<g transform="translate(${x} ${y})"><path class="s10-new" style="--i:${i}" d="${star5(0, 0, 5 + (i % 3) * 2)}" fill="${C.goldL}"/></g>`;
    }).join('');

    return svg(10, 'Yıldızlı gece gökyüzünün altında sıcak ışık yayan bir masal feneri. Ufuk çizgisinde yan yana gülümseyen iki yetişkin kardeş; etraflarında elim sende oynayan minik çocuklar koşuşuyor. Gökyüzünde altın ateş böcekleri süzülüyor.', `
      <defs>
        <linearGradient id="s10-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D172A"/><stop offset=".7" stop-color="#1A2B4C"/><stop offset="1" stop-color="#2A3B5E"/></linearGradient>
        <radialGradient id="s10-lamp"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".6"/><stop offset=".35" stop-color="${C.gold}" stop-opacity=".2"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="s10-core"><stop offset="0" stop-color="#FFF4D9" stop-opacity=".9"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="s10-firefly"><stop offset="0" stop-color="#FFE7A0" stop-opacity=".9"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="s10-moon"><stop offset="0" stop-color="#FFF4D9" stop-opacity=".45"/><stop offset="1" stop-color="#FFF4D9" stop-opacity="0"/></radialGradient>
        <linearGradient id="s10-milky" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4D9" stop-opacity="0"/><stop offset=".5" stop-color="#FFF4D9" stop-opacity=".09"/><stop offset="1" stop-color="#FFF4D9" stop-opacity="0"/></linearGradient>
        ${duskFilter('s10-dusk')}
        ${duskFilter('s10-dusk-kid', { dx: 1.5 })}
      </defs>
      ${bleed('url(#s10-sky)')}
      <path d="M-200 340 C100 160 500 60 1000 -80 L1000 40 C500 170 100 270 -200 440Z" fill="url(#s10-milky)"/>
      ${starField(90, [-200, -300, 1000, 440], 21, { color: C.cream, rmin: 1, rmax: 2.8 })}
      <g class="s10-extra">${extra}</g>
      <circle cx="636" cy="104" r="70" fill="url(#s10-moon)"/>
      <path d="M620 74 a34 34 0 1 0 40 46 a27 27 0 1 1 -40 -46Z" fill="#FFF4D9" ${st(1.6, '#E9D9AE')}/>
      <g class="s10-shoot"><path d="M0 0 L-90 34" stroke="#FFF4D9" stroke-width="2.4" stroke-linecap="round" opacity=".9"/><circle r="3" fill="#fff"/></g>

      <!-- tepeler -->
      <path d="M-700 430 C-300 410 0 396 240 412 C520 430 760 400 1500 420 V1300 H-700Z" fill="#172848"/>
      <path d="M-700 520 C-200 500 100 470 400 478 C700 486 1000 500 1500 512 V1300 H-700Z" fill="#101D38"/>
      <path d="M40 506 C160 488 260 476 400 478 C540 480 640 488 760 500" fill="none" stroke="${C.gold}" stroke-width="2" opacity=".35"/>

      ${lantern()}

      <!-- iki yetişkin kardeş -->
      <g filter="url(#s10-dusk)">
        ${abi({ x: 404, y: 498, s: 1.1, arms: [6, -4], lean: 2.5, head: { face: 'happy' }, id: true })}
        ${bekir({ x: 492, y: 500, s: 1.4, arms: [-4, 6], head: { face: 'happy' }, id: true })}
      </g>
      <g class="s10-heart"><path d="M448 200 c-8 -14 -28 -6 -20 10 l20 20 l20 -20 c8 -16 -12 -24 -20 -10z" fill="${C.rose}" ${st(2)}/></g>

      <!-- elim sende oynayan minik çocuklar -->
      <g filter="url(#s10-dusk-kid)">
        <g transform="translate(250 590)"><g class="s10-run r1"><g class="s10-flip"><g class="hop">${kid('abi', 0.38)}</g></g></g></g>
        <g transform="translate(250 590)"><g class="s10-run r2"><g class="s10-flip"><g class="hop" style="animation-delay:-.4s">${kid('bekir', 0.46)}</g></g></g></g>
        <g transform="translate(560 600)"><g class="s10-run r3"><g class="s10-flip"><g class="hop" style="animation-delay:-.2s">${kid('bekir', 0.42)}</g></g></g></g>
      </g>
      <g transform="translate(340 528)"><g class="s10-tag"><text text-anchor="middle" class="hand" font-size="24" font-weight="700" fill="${C.goldL}">elim sende!</text></g></g>
      <path d="M40 620 q6 -14 12 0 M330 626 q6 -14 12 0 M700 616 q6 -14 12 0" fill="none" stroke="#1F3159" stroke-width="2.6" stroke-linecap="round"/>

      ${fireflies}
      ${sparkle(300, 120, 10, { fill: C.goldL, d: 0.4 })}${sparkle(520, 60, 8, { fill: C.goldL, d: 1.2 })}${sparkle(90, 220, 9, { fill: C.goldL, d: 2 })}
    `);
  },

  text() {
    return paras(
      'Hikâyede belki doğru olmayan ve tartışmalı kısımlar olabilir ama tartışmaya açık olmayan tek bir gerçek var: O da seni çok sevdiğim ve abim olduğun için kendimi çok şanslı hissettiğim. İyi ki doğdun, iyi ki abimsin! Seni çoooook ama çok seviyorum.',
      'Nice bizli senelere… Çocuklarımızla hep beraber elim sende oynadığımız günlere!'
    ).replace('<p class="reveal"', '<p class="reveal lead"') + `
      <p class="signature reveal" style="--i:3">— Bekir</p>
      <div class="final-actions reveal" style="--i:4">
        <button class="btn-gold" type="button" data-action="celebrate">Yıldızları Yak &amp; Kutla ✨</button>
        <button class="link-restart" type="button" data-action="restart">↺ Baştan Oku</button>
      </div>`;
  },

  mount(page) {
    const btn = page.querySelector('[data-action="celebrate"]');
    const light = () => page.querySelector('.scene-svg')?.classList.add('s10-lit');
    btn.addEventListener('click', light);
    return () => btn.removeEventListener('click', light);
  }
};
