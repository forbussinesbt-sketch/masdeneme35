/* Sahne 8 — Süper Sonik İksir */
import { C, st, bleed, svg, abi, bekir, bubble, sparkle, star5, paras } from './shared.js';

/* Abinin elinde (sol-kol koordinatlarında, el = -36,-79) boynundan tutulan iksir */
const potion = `<g class="s8-potion" id="iksir-sisesi">
  <circle class="s8-potion-glow" cx="-39" cy="-50" r="34" fill="url(#s8-glow)"/>
  <path d="M-42 -82 H-33 L-34 -64 C-22 -60 -22 -36 -39 -34 C-56 -36 -56 -60 -44 -64Z" fill="#E8F7EE" fill-opacity=".75" ${st(2.2)}/>
  <path d="M-51 -52 C-52 -42 -46 -37 -39 -37 C-32 -37 -26 -42 -27 -52Z" fill="#2FAE7A" ${st(1.4)}/>
  <circle cx="-44" cy="-46" r="2" fill="${C.goldL}"/><circle cx="-35" cy="-43" r="1.6" fill="#fff"/><circle cx="-40" cy="-56" r="1.4" fill="${C.goldL}"/>
  <path d="M-48 -58 C-47 -61 -45 -63 -42 -63" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
  <path d="M-44 -82 H-31" ${st(3)}/>
  <g class="s8-bubbles">
    <circle cx="-40" cy="-90" r="2.4" fill="${C.goldL}" ${st(.8)}/><circle cx="-35" cy="-98" r="1.8" fill="#8FE3B8" ${st(.8)}/><circle cx="-42" cy="-104" r="1.4" fill="${C.goldL}"/>
  </g>
</g>`;

function zigRing(rx, ry, n = 22, amp = 9) {
  let d = '';
  for (let i = 0; i <= n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const k = i % 2 ? 1 + amp / rx : 1 - amp / rx;
    d += (i ? 'L' : 'M') + (Math.cos(a) * rx * k).toFixed(1) + ' ' + (Math.sin(a) * ry * k).toFixed(1);
  }
  return d + 'Z';
}

export default {
  n: 8,
  phase: 'day',
  title: 'Süper Sonik İksir',
  bg: '#FCEBC8',
  tappable: true,
  tapTarget: '.s8-potion, .s8-tag, .abi',
  replay: 'iksiri tekrar iç',

  svg() {
    return svg(8, 'Okul yolu. Abi sinsi bir gülümsemeyle zümrüt rengi, altın kabarcıklı Süper Sonik iksirini kafaya diker. Etrafında altın şimşek halkaları çıkar, arkasında hız çizgileri bırakarak ışık gibi fırlar ve şaşıran kardeşinin omzuna dokunur: ELİM SENDE! Kardeşin aklında tek soru: HİLE?', `
      <defs>
        <linearGradient id="s8-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DF"/><stop offset="1" stop-color="#FBDDA6"/></linearGradient>
        <radialGradient id="s8-glow"><stop offset="0" stop-color="#C9FFE0" stop-opacity=".95"/><stop offset=".45" stop-color="${C.gold}" stop-opacity=".55"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
      </defs>
      ${bleed('url(#s8-sky)')}
      <g class="drift" style="--d:-20s"><path d="M120 110 c6 -16 28 -16 32 -4 c12 -6 26 4 18 14 h-54z" fill="#fff" ${st(2)}/></g>
      <path d="M260 120 q6 -6 12 0 q6 -6 12 0 M300 96 q5 -5 10 0 q5 -5 10 0" fill="none" ${st(2)}/>

      <!-- okul -->
      <g>
        <path d="M-700 384 H1500 V1300 H-700Z" fill="#A9C27A"/>
        <path d="M-700 384 C-200 370 200 392 500 380 C800 368 1100 386 1500 378" fill="none" ${st(2.4)}/>
        <rect x="548" y="262" width="230" height="124" fill="#F7E7C5" ${st(2.6)}/>
        <path d="M536 266 L663 206 L790 266Z" fill="${C.red}" ${st(2.6)}/>
        <rect x="638" y="170" width="50" height="64" fill="#F7E7C5" ${st(2.4)}/>
        <path d="M628 174 L663 140 L698 174Z" fill="${C.red}" ${st(2.4)}/>
        <path d="M663 140 V118" ${st(2.4)}/><path d="M663 118 L686 124 L663 132Z" fill="${C.gold}" ${st(1.8)}/>
        <circle cx="663" cy="196" r="13" fill="#fff" ${st(2)}/><path d="M663 196 V188 M663 196 L669 199" ${st(1.8)}/>
        <rect x="642" y="320" width="42" height="66" rx="20" fill="${C.wood}" ${st(2.4)}/>
        ${[566, 600, 704, 738].map((x) => `<rect x="${x}" y="288" width="24" height="30" rx="3" fill="#BFE0F0" ${st(2)}/><path d="M${x + 12} 288 V318" stroke="${C.ink}" stroke-width="1.4"/>`).join('')}
        <rect x="618" y="236" width="90" height="22" rx="4" fill="${C.green}" ${st(2)}/>
        <text x="663" y="252" text-anchor="middle" class="title-font" font-weight="800" font-size="14" letter-spacing="2" fill="${C.cream}">OKUL</text>
      </g>
      <!-- ağaçlar ve çit -->
      <g transform="translate(70 360)"><rect x="-6" y="-10" width="12" height="40" fill="${C.woodD}" ${st(2)}/><circle cy="-40" r="42" fill="${C.greenL}" ${st(2.4)}/><circle cx="-18" cy="-52" r="10" fill="#5B9677"/></g>
      <g transform="translate(470 350)"><rect x="-5" y="-6" width="10" height="36" fill="${C.woodD}" ${st(2)}/><circle cy="-30" r="32" fill="${C.greenL}" ${st(2.4)}/></g>
      <path d="M-700 404 H1500" stroke="${C.woodL}" stroke-width="5"/>
      ${Array.from({ length: 22 }, (_, i) => `<rect x="${-60 + i * 44}" y="386" width="10" height="34" rx="3" fill="${C.cream}" ${st(1.8)}/>`).join('')}
      <!-- okul yolu -->
      <path d="M-700 560 C-100 540 200 520 400 506 C560 494 640 420 664 386 L690 386 C676 430 640 500 560 540 C460 590 200 610 -700 640Z" fill="#EBCF9B" ${st(2.4)}/>
      <path d="M90 600 q6 -12 12 0 M330 616 q6 -12 12 0 M720 520 q6 -12 12 0 M760 600 q6 -12 12 0" fill="none" stroke="${C.green}" stroke-width="2.4" stroke-linecap="round"/>
      <g transform="translate(724 470)"><g class="float" style="--t:2.4s">
        <path d="M0 0 C-10 -14 -22 -6 -14 4 C-22 12 -10 18 0 6 C10 18 22 12 14 4 C22 -6 10 -14 0 0Z" fill="${C.gold}" ${st(1.6)}/><path d="M0 -4 V8" ${st(1.6)}/>
      </g></g>

      <!-- Bekir -->
      <ellipse cx="618" cy="598" rx="34" ry="6" fill="${C.ink}" opacity=".16"/>
      <g class="s8-kid">${bekir({ x: 618, y: 596, s: 0.98, flip: true, arms: [8, 8], head: { face: 'smile', look: 3 }, headAlt: { face: 'shock' }, id: true })}</g>
      <g class="s8-hile"><text x="700" y="404" text-anchor="middle" class="hand" font-size="38" font-weight="700" fill="${C.red}" stroke="#fff" stroke-width="4" paint-order="stroke" transform="rotate(6 700 404)">HİLE?</text></g>

      <!-- Abi + iksir -->
      <g class="s8-dash-wrap">
        <g class="s8-ghost g2"><use href="#s8-abi-figure" opacity=".18"/></g>
        <g class="s8-ghost g1"><use href="#s8-abi-figure" opacity=".32"/></g>
        <g class="s8-dash">
          <g class="s8-lines">
            <path d="M110 430 H10 M120 470 H-20 M110 510 H20 M118 550 H-6" stroke="${C.gold}" stroke-width="6" stroke-linecap="round"/>
            <path d="M110 430 H10 M120 470 H-20 M110 510 H20 M118 550 H-6" stroke="${C.ink}" stroke-width="1.3" stroke-linecap="round" opacity=".5"/>
          </g>
          <g class="s8-rings">
            <g transform="translate(168 490)"><path class="s8-ring r1" d="${zigRing(88, 132)}" fill="none" stroke="${C.gold}" stroke-width="4" stroke-linejoin="round"/>
            <path class="s8-ring r2" d="${zigRing(70, 112, 18, 8)}" fill="none" stroke="#F8DA8C" stroke-width="3" stroke-linejoin="round"/></g>
          </g>
          <g class="s8-lean"><g id="s8-abi-figure">
            <ellipse cx="168" cy="596" rx="40" ry="6" fill="${C.ink}" opacity=".16"/>
            ${abi({ x: 168, y: 594, s: 1.08, arms: [6, 10], handR: potion, cls: 's8-abi', head: { face: 'sly', look: 2 }, id: true })}
          </g></g>
          <path class="s8-stream" d="M202 398 C194 402 182 410 172 420" fill="none" stroke="#2FAE7A" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 5"/>
          <g class="s8-gulp"><text x="268" y="362" text-anchor="middle" class="hand" font-size="28" font-weight="700" fill="${C.green}" stroke="${C.cream}" stroke-width="4" paint-order="stroke" transform="rotate(-8 268 362)">gluk gluk…</text></g>
        </g>
      </g>
      <g class="s8-tag">${bubble(446, 326, 196, 56, 'ELİM SENDE!', { tail: 'b', size: 32, color: C.green })}</g>
      <g class="s8-sparks">${sparkle(150, 330, 12, { fill: C.gold, t: 1, stroke: st(1.2) })}${sparkle(230, 360, 9, { fill: C.goldL, d: 0.3, t: 0.9, stroke: st(1.2) })}${sparkle(110, 450, 10, { fill: C.gold, d: 0.5, t: 1.1, stroke: st(1.2) })}</g>
      <g class="s8-label"><g transform="translate(316 446) rotate(-6)">
        <rect x="-62" y="-20" width="124" height="38" rx="6" fill="${C.cream}" ${st(2.2)}/>
        <text y="7" text-anchor="middle" class="hand" font-size="25" font-weight="700" fill="${C.green}">Süper Sonik</text>
        <path d="M-46 18 C-66 40 -84 62 -96 84" fill="none" stroke="${C.ink}" stroke-width="1.6" stroke-dasharray="3 4"/>
      </g></g>
    `);
  },

  text() {
    return paras(
      'Çocukla abisi bir zamanlar okula beraber gidip gelirmiş, yolda kovalamaca oynarlarmış. Bisiklet sürerken sürekli yenilen abisi, elim sende oynarken hile yapmaya karar vermiş. Bir iksir içmiş; bu sayede süper sonik reflekslere sahip olmuş ve sürekli kazanmış. Fakat olsun, herkes bunun hile olduğunu biliyormuş.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  animate(stage, ctx) {
    ctx.audio.whoosh(ctx.reduced ? 0.1 : 3.1, true);
  }
};
