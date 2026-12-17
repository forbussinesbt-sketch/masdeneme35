/* Sahne 5 — Usta ve Çırak */
import { C, st, bleed, svg, abi, bekir, sparkle, star5, paras } from './shared.js';

const ORBIT = { cx: 400, cy: 326, rx: 318, ry: 220 };

const ICONS = [
  // 1 · kalem (çizim)
  `<g transform="rotate(-40)">
     <rect x="-5.5" y="-20" width="11" height="28" fill="${C.gold}" ${st(2)}/>
     <path d="M-1.8 -20 V8" stroke="${C.goldD}" stroke-width="1.6"/>
     <path d="M-5.5 8 L0 20 L5.5 8Z" fill="${C.creamD}" ${st(2)}/>
     <path d="M-1.8 16 L0 20 L1.8 16Z" fill="${C.ink}"/>
     <rect x="-5.5" y="-27" width="11" height="7" rx="2" fill="${C.rose}" ${st(2)}/>
   </g>`,
  // 2 · bisiklet
  `<g>
     <circle cx="-12" cy="6" r="8.5" fill="none" ${st(2.6)}/><circle cx="12" cy="6" r="8.5" fill="none" ${st(2.6)}/>
     <path d="M-12 6 L-2 6 L-7 -6 L8 -6 L12 6 M-2 6 L8 -6 M7 -6 L5 -13 M1 -13 L10 -12" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M-11 -8 L-3 -8" ${st(3)}/>
   </g>`,
  // 3 · oyun zarı
  `<g transform="rotate(12)">
     <rect x="-14" y="-14" width="28" height="28" rx="6" fill="#fff" ${st(2.4)}/>
     <circle cx="-6.5" cy="-6.5" r="2.6" fill="${C.navy}"/><circle cx="6.5" cy="6.5" r="2.6" fill="${C.navy}"/>
     <circle cx="0" cy="0" r="2.6" fill="${C.red}"/><circle cx="6.5" cy="-6.5" r="2.6" fill="${C.navy}"/><circle cx="-6.5" cy="6.5" r="2.6" fill="${C.navy}"/>
   </g>`,
  // 4 · tarih (miğfer + parşömen)
  `<g>
     <path d="M-14 12 C-18 4 -10 -2 0 0 C10 -2 18 4 14 12Z" fill="${C.creamD}" ${st(1.8)} transform="translate(0 4)"/>
     <path d="M-15 6 C-15 -14 15 -14 15 6Z" fill="#B9BEC9" ${st(2.2)}/>
     <path d="M-15 6 H15" ${st(2.4)}/>
     <path d="M0 -12 V-20" ${st(2.4)}/><path d="M0 -20 C6 -24 12 -20 14 -14 C8 -16 4 -16 0 -16Z" fill="${C.red}" ${st(1.6)}/>
     <path d="M-1.5 6 V14 H1.5 V6" fill="#B9BEC9" ${st(1.6)}/>
     <path d="M-8 -6 C-6 -9 -2 -10 2 -10" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
   </g>`,
  // 5 · π (matematik)
  `<text y="12" text-anchor="middle" class="title-font" font-weight="800" font-size="36" fill="${C.navy}">π</text>`,
  // 6 · hilal + kitap (din)
  `<g>
     <path d="M0 12 C-6 8 -14 8 -19 10 L-19 -3 C-14 -5 -6 -5 0 -1Z" fill="#fff" ${st(2)}/>
     <path d="M0 12 C6 8 14 8 19 10 L19 -3 C14 -5 6 -5 0 -1Z" fill="#fff" ${st(2)}/>
     <path d="M-14 2 C-10 1 -6 1 -3 3 M14 2 C10 1 6 1 3 3" stroke="${C.green}" stroke-width="1.4"/>
     <path d="M-4 -12 a8 8 0 1 0 10 -6 a6 6 0 1 1 -10 6Z" fill="${C.gold}" ${st(1.6)}/>
     <path d="${star5(9, -16, 3.2)}" fill="${C.gold}"/>
   </g>`,
  // 7 · göz kırpan kırmızı gül
  `<g>
     <path d="M0 8 C-1 14 0 18 1 22" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>
     <path d="M1 16 C8 12 12 14 12 18 C8 20 4 19 1 16Z" fill="${C.greenL}" ${st(1.4)}/>
     <circle cy="-3" r="13" fill="${C.rose}" ${st(2.2)}/>
     <path d="M-9 -8 C-6 -14 6 -15 9 -8 M-10 2 C-6 6 6 6 10 2" fill="none" stroke="#B02F3C" stroke-width="1.6" stroke-linecap="round"/>
     <circle cx="-4.5" cy="-4" r="1.8" fill="${C.ink}"/>
     <g class="wink-open"><circle cx="4.5" cy="-4" r="1.8" fill="${C.ink}"/></g>
     <path class="wink-closed" d="M2 -4 Q4.5 -6.5 7 -4" fill="none" ${st(1.6)}/>
     <path d="M-3 1 Q0 3.6 3 1" fill="none" ${st(1.5)}/>
     <ellipse cx="-8" cy="0" rx="2.4" ry="1.4" fill="#F7B0B6"/><ellipse cx="8" cy="0" rx="2.4" ry="1.4" fill="#F7B0B6"/>
   </g>`
];

export function medalTransform(i, t = 0) {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / ICONS.length + t;
  const x = ORBIT.cx + ORBIT.rx * Math.cos(a);
  const y = ORBIT.cy + ORBIT.ry * Math.sin(a);
  const s = 0.86 + 0.2 * ((Math.sin(a) + 1) / 2);
  return `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(3)})`;
}

function medal(icon, i) {
  return `<g class="medal ${i === 6 ? 'medal-rose' : ''}" transform="${medalTransform(i, 0.3)}">
    <circle class="m-glow" r="54" fill="url(#s5-glow)"/>
    <g class="m-face">
      <circle r="35" fill="${C.cream}" stroke="${C.gold}" stroke-width="6"/>
      <circle r="38" fill="none" ${st(2)}/>
      <circle r="27" fill="none" stroke="${C.goldD}" stroke-width="1.4" stroke-dasharray="1 5" stroke-linecap="round"/>
      ${icon}
    </g>
  </g>`;
}

export default {
  n: 5,
  phase: 'day',
  title: 'Usta ve Çırak',
  bg: '#FBEBC9',

  svg() {
    const flags = Array.from({ length: 13 }, (_, i) => {
      const x = -20 + i * 70, y = 34 + Math.sin((i / 12) * Math.PI) * 26;
      const col = [C.gold, C.green, C.cream, C.wood][i % 4];
      return `<path d="M${x - 18} ${y} L${x + 18} ${y + 2} L${x} ${y + 34}Z" fill="${col}" ${st(1.8)}/>`;
    }).join('');

    const stick = `<path d="M-36 -79 L-49 2" stroke="${C.ink}" stroke-width="6.4" stroke-linecap="round"/>
      <path d="M-36 -79 L-49 2" stroke="${C.woodL}" stroke-width="3.2" stroke-linecap="round"/>
      <g transform="translate(-49 4)"><path class="twinkle" style="--t:1.6s" d="${star5(0, 0, 9)}" fill="${C.gold}" ${st(1.6)}/></g>`;
    const book = `<g transform="translate(-37 -72) rotate(8)">
      <rect x="-15" y="-20" width="28" height="36" rx="3" fill="${C.green}" ${st(2.2)}/>
      <rect x="11" y="-18" width="4" height="32" fill="${C.cream}" ${st(1.4)}/>
      <path d="${star5(-1, -3, 6)}" fill="${C.gold}" ${st(1)}/>
      <path d="M-10 8 H6" stroke="${C.gold}" stroke-width="1.6"/></g>`;

    return svg(5, 'Ortada elinde öğretmen çubuğu ve kitap tutan abi, yanında heyecanla parmak kaldıran küçük kardeş. Etraflarında dairesel bir yörüngede kalem, bisiklet, zar, miğfer, pi sayısı, hilalli kitap ve göz kırpan kırmızı bir gül madalyonu dönüyor; sırayla altın ışıkla parlıyorlar.', `
      <defs>
        <radialGradient id="s5-bg" cx="50%" cy="45%" r="70%">
          <stop offset="0" stop-color="#FFF8E6"/><stop offset=".7" stop-color="#FBEBC9"/><stop offset="1" stop-color="#F3D9A4"/>
        </radialGradient>
        <radialGradient id="s5-glow">
          <stop offset="0" stop-color="#FFF3C4" stop-opacity="1"/><stop offset=".5" stop-color="${C.gold}" stop-opacity=".6"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      ${bleed('url(#s5-bg)')}
      <path d="M-700 560 C-200 520 200 536 400 540 C640 544 1000 520 1500 556 V1300 H-700Z" fill="#C9D79E" ${st(2.4)}/>
      <path d="M-700 596 C-100 576 300 590 400 590 C700 590 1100 572 1500 600 V1300 H-700Z" fill="#AFC584"/>
      <path d="M-40 20 Q400 86 840 20" fill="none" stroke="${C.woodD}" stroke-width="2"/>
      ${flags}
      ${[[120, 140], [690, 150], [90, 400], [716, 420], [250, 96], [560, 92]].map(([x, y], i) => sparkle(x, y, 9, { d: i * 0.5, fill: C.gold })).join('')}

      <!-- yörünge -->
      <ellipse cx="${ORBIT.cx}" cy="${ORBIT.cy}" rx="${ORBIT.rx}" ry="${ORBIT.ry}" fill="none" stroke="${C.goldD}" stroke-width="2.4" stroke-dasharray="2 11" stroke-linecap="round" opacity=".8"/>

      <!-- karakterler -->
      <ellipse cx="400" cy="590" rx="130" ry="12" fill="${C.ink}" opacity=".14"/>
      ${abi({ x: 342, y: 588, s: 1.34, arms: [128, 22], handL: stick, handR: book, head: { face: 'smile', brows: 'up', look: 2 }, id: true })}
      <g class="hop">${bekir({ x: 478, y: 588, s: 1.22, arms: [10, 162], head: { face: 'starry', look: -1.5 }, id: true })}</g>
      <g transform="translate(548 240)"><text class="hand bounce-text" text-anchor="middle" font-size="30" font-weight="700" fill="${C.green}">ben! ben!</text></g>

      <!-- madalyonlar -->
      <g class="medals">${ICONS.map(medal).join('')}</g>
    `);
  },

  text() {
    return paras(
      'Sonraları abisi çocuğa her şeyi öğretmeye başlamış: çizim yapmak, bisiklet sürmek, oyunlar oynamak, tarih, matematik, din ve tabii ki kızları tavlamak… Fakat çocuk çok yetenekli olduğu için abisini hemen yenermiş.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  animate(stage, ctx) {
    const medals = [...stage.querySelectorAll('.medal')];
    let raf = 0;
    let lit = 0;
    const start = performance.now();
    const place = (t) => medals.forEach((m, i) => m.setAttribute('transform', medalTransform(i, t)));
    if (!ctx.reduced) {
      const loop = (now) => {
        place(0.3 + (now - start) * 0.00017);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    const light = () => {
      medals.forEach((m) => m.classList.remove('lit'));
      medals[lit].classList.add('lit');
      lit = (lit + 1) % medals.length;
    };
    let timer = 0;
    const first = setTimeout(() => { light(); timer = setInterval(light, 1050); }, 900);
    return () => { cancelAnimationFrame(raf); clearInterval(timer); clearTimeout(first); };
  }
};
