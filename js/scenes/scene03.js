/* Sahne 3 — İsim Koyma Töreni */
import { C, st, bleed, svg, abi, sparkle, starShape, star5, paras } from './shared.js';

const cloudFace = (y = -14, kind = 'shock') => `
  <g class="blink">
    <circle cx="-16" cy="${y}" r="6.4" fill="#fff" ${st(2)}/><circle cx="-15" cy="${y + 1}" r="3.4" fill="${C.navy}"/>
    <circle cx="14" cy="${y}" r="6.4" fill="#fff" ${st(2)}/><circle cx="15" cy="${y + 1}" r="3.4" fill="${C.navy}"/>
  </g>
  ${kind === 'shock' ? `<ellipse cx="-1" cy="${y + 13}" rx="4.4" ry="5" fill="${C.mouth}" ${st(1.8)}/>` : `<path d="M-6 ${y + 12} Q-1 ${y + 17} 4 ${y + 12}" fill="none" ${st(2)}/>`}
  <ellipse cx="-28" cy="${y + 8}" rx="5" ry="3" fill="${C.blush}" opacity=".6"/>
  <ellipse cx="26" cy="${y + 8}" rx="5" ry="3" fill="${C.blush}" opacity=".6"/>`;

function dreamCloud() {
  return `
    <path d="M-78 26 C-102 26 -104 -6 -80 -12 C-84 -42 -48 -54 -32 -34 C-24 -62 18 -64 26 -36 C42 -54 78 -42 72 -12 C98 -10 100 26 74 26Z" fill="#F7DCEB" ${st(2.6)}/>
    <path d="M-60 -18 C-56 -30 -44 -34 -36 -28 M8 -46 C16 -48 22 -42 24 -36" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" opacity=".85"/>
    ${cloudFace(-14)}
    <text y="20" text-anchor="middle" class="title-font" font-style="italic" font-weight="700" font-size="23" fill="${C.navy}">Kadir</text>
    <text x="80" y="-40" class="hand" font-size="22" font-weight="700" fill="#9C6FA8">z</text>
    <text x="92" y="-56" class="hand" font-size="16" font-weight="700" fill="#9C6FA8">z</text>`;
}

function stormCloud() {
  return `
    <g class="flicker-bolt">
      <path d="M-34 22 L-46 46 L-36 44 L-46 68 L-24 38 L-34 40 L-26 22Z" fill="${C.gold}" ${st(2)}/>
      <path d="M30 22 L22 40 L30 39 L22 58 L40 34 L32 35 L38 22Z" fill="${C.goldL}" ${st(2)}/>
    </g>
    <path d="M-80 26 C-104 24 -102 -8 -80 -12 C-86 -40 -52 -52 -36 -32 C-30 -60 14 -62 22 -36 C38 -56 76 -44 70 -12 C96 -12 98 26 72 26Z" fill="#A4AEC2" ${st(2.6)}/>
    <path d="M-80 26 C-60 18 -40 30 -20 22 C0 30 30 18 72 26" fill="none" stroke="#8792A8" stroke-width="3"/>
    <path d="M-26 -30 l4 -6 M-6 -36 l4 -6" ${st(2.2)}/>
    ${cloudFace(-14)}
    <text y="20" text-anchor="middle" class="title-font" font-style="italic" font-weight="700" font-size="23" fill="${C.cream}" stroke="${C.ink}" stroke-width=".8" paint-order="stroke">Boran</text>`;
}

function mergedCloud() {
  return `
    <path d="M-118 34 C-150 34 -152 -6 -122 -14 C-130 -52 -82 -70 -58 -46 C-48 -84 8 -88 20 -52 C40 -78 94 -66 92 -26 C128 -26 134 30 104 34Z" fill="url(#s3-merge)" ${st(2.8)}/>
    <path d="M-96 -24 C-92 -38 -78 -44 -66 -38 M2 -66 C14 -70 24 -62 26 -54" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".8"/>
    <g class="blink">
      <circle cx="-20" cy="-20" r="7" fill="#fff" ${st(2)}/><circle cx="-18" cy="-19" r="3.8" fill="${C.navy}"/>
      <circle cx="18" cy="-20" r="7" fill="#fff" ${st(2)}/><circle cx="20" cy="-19" r="3.8" fill="${C.navy}"/>
    </g>
    <path d="M-7 -6 Q0 0 7 -6" fill="none" ${st(2.2)}/>
    <ellipse cx="-36" cy="-10" rx="6" ry="3.4" fill="${C.blush}" opacity=".6"/><ellipse cx="34" cy="-10" rx="6" ry="3.4" fill="${C.blush}" opacity=".6"/>
    <text y="24" text-anchor="middle" class="title-font" font-style="italic" font-weight="800" font-size="30" fill="${C.navy}" stroke="#fff" stroke-width="3" paint-order="stroke">Kadir Boran</text>
    <path d="M100 34 L92 52 L100 50 L92 68 L110 44 L102 46 L108 34Z" fill="${C.gold}" ${st(1.8)}/>
    <path d="M-132 -30 a12 12 0 1 0 12 -16 a9 9 0 1 1 -12 16Z" fill="${C.goldL}" ${st(1.8)}/>`;
}

export default {
  n: 3,
  phase: 'day',
  title: 'İsim Koyma Töreni',
  bg: '#F8EBCF',
  replay: 'tekrar',

  svg() {
    return svg(3, 'İkiye bölünmüş sahne: solda "Kadir" yazan pofuduk bir rüya bulutu ile "Boran" yazan şimşekli fırtına bulutu şaşkın gözlerle çarpışıp birleşiyor; sağda altın bir parşömen açılıyor, spot ışığı altında "BEKİR" yazıyor ve abi gururla başını sallıyor.', `
      <defs>
        <linearGradient id="s3-merge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#F7DCEB"/><stop offset=".55" stop-color="#E2D3EA"/><stop offset="1" stop-color="#AEB8CB"/>
        </linearGradient>
        <linearGradient id="s3-spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFFBEA" stop-opacity=".95"/><stop offset="1" stop-color="#FFE7A0" stop-opacity="0"/>
        </linearGradient>
        <linearGradient id="s3-parch" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFF6DA"/><stop offset=".6" stop-color="#F8E2A8"/><stop offset="1" stop-color="#EBC77A"/>
        </linearGradient>
        <linearGradient id="s3-goldtext" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFE08A"/><stop offset=".55" stop-color="${C.gold}"/><stop offset="1" stop-color="${C.goldD}"/>
        </linearGradient>
        <radialGradient id="s3-dreambg" cx="40%" cy="30%" r="80%">
          <stop offset="0" stop-color="#F6EEF7"/><stop offset="1" stop-color="#E5D6EC"/>
        </radialGradient>
      </defs>
      ${bleed('#F8EBCF')}

      <!-- SOL: ne denk geldiyse -->
      <rect x="26" y="34" width="358" height="572" rx="24" fill="url(#s3-dreambg)" ${st(2.4)}/>
      <rect x="36" y="44" width="338" height="552" rx="18" fill="none" stroke="#C7A8CF" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round"/>
      ${sparkle(76, 128, 10, { fill: '#C7A8CF', d: 0.2 })}${sparkle(330, 150, 8, { fill: '#C7A8CF', d: 1.1 })}
      ${sparkle(312, 520, 9, { fill: '#C7A8CF', d: 0.7 })}${sparkle(70, 470, 7, { fill: '#C7A8CF', d: 1.6 })}
      <path d="M86 170 a20 20 0 1 0 18 -26 a15 15 0 1 1 -18 26Z" fill="${C.goldL}" ${st(2)}/>
      <text x="205" y="98" text-anchor="middle" class="hand" font-size="34" font-weight="700" fill="#7D5A8C">ne denk geldiyse…</text>

      <g transform="translate(150 318)"><g class="s3-dream">${dreamCloud()}</g></g>
      <g transform="translate(264 334)"><g class="s3-storm">${stormCloud()}</g></g>
      <g transform="translate(206 300)"><g class="s3-bonk">
        <path d="${star5(0, 0, 26, 12)}" fill="#fff" ${st(2)}/>
        <text y="-34" text-anchor="middle" class="hand" font-size="30" font-weight="700" fill="${C.red}">BONK!</text>
      </g></g>
      <g transform="translate(206 340)"><g class="s3-merged"><g class="float" style="--t:4.5s">${mergedCloud()}</g></g></g>
      <text class="s3-sum hand" x="206" y="500" text-anchor="middle" font-size="28" font-weight="700" fill="#7D5A8C">rüya + fırtına = isim ✓</text>

      <!-- Ayraç sarmaşığı -->
      <path d="M400 30 C390 110 410 170 400 250 C390 330 410 400 400 480 C392 540 404 590 400 620" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round"/>
      ${[[396, 110, -40], [404, 190, 40], [394, 400, -40], [405, 470, 40], [396, 560, -30]].map(([x, y, r]) => `<ellipse cx="${x + (r < 0 ? -10 : 10)}" cy="${y}" rx="11" ry="5" transform="rotate(${r} ${x + (r < 0 ? -10 : 10)} ${y})" fill="${C.greenL}" ${st(1.6)}/>`).join('')}
      <circle cx="400" cy="320" r="20" fill="${C.cream}" stroke="${C.gold}" stroke-width="4"/>
      <path class="spin-slow" d="${star5(400, 320, 12)}" fill="${C.gold}" ${st(1.4)}/>

      <!-- SAĞ: özenle seçildi -->
      <rect x="416" y="34" width="358" height="572" rx="24" fill="#FCE8BC" ${st(2.4)}/>
      <polygon class="s3-spot" points="548,-60 648,-60 744,540 452,540" fill="url(#s3-spot)"/>
      <text x="595" y="98" text-anchor="middle" class="hand" font-size="34" font-weight="700" fill="${C.green}">özenle seçildi!</text>

      <!-- Parşömen -->
      <g class="s3-paper">
        <rect x="474" y="146" width="172" height="296" fill="url(#s3-parch)" ${st(2.4)}/>
        <rect x="486" y="160" width="148" height="268" fill="none" stroke="${C.goldD}" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>
        <path d="M490 400 C530 392 590 408 630 398" fill="none" stroke="${C.wood}" stroke-width="1.6" opacity=".4"/>
        <path d="${star5(560, 196, 13)}" fill="${C.gold}" ${st(1.6)}/>
        <path d="M512 196 H540 M580 196 H608" stroke="${C.goldD}" stroke-width="2" stroke-linecap="round"/>
      </g>
      <g class="s3-name">
        <text x="560" y="312" text-anchor="middle" class="title-font" font-weight="800" font-size="50" letter-spacing="3" fill="url(#s3-goldtext)" stroke="${C.ink}" stroke-width="2" paint-order="stroke">BEKİR</text>
        <text x="560" y="358" text-anchor="middle" class="hand" font-size="26" font-weight="700" fill="${C.green}">en havalı isim</text>
      </g>
      <g class="s3-burst">
        ${sparkle(486, 260, 14, { fill: '#fff', d: 0.1, t: 1.6, stroke: st(1.2) })}${sparkle(640, 250, 12, { fill: '#fff', d: 0.6, t: 1.8, stroke: st(1.2) })}
        ${sparkle(500, 352, 10, { fill: C.gold, d: 0.9 })}${sparkle(628, 344, 11, { fill: C.gold, d: 0.3 })}
        ${starShape(560, 248, 8, { d: 0.5 })}
      </g>
      <!-- Rulolar -->
      <g>
        <rect x="458" y="134" width="204" height="22" rx="11" fill="${C.woodL}" ${st(2.4)}/>
        <circle cx="456" cy="145" r="9" fill="${C.gold}" ${st(2)}/><circle cx="664" cy="145" r="9" fill="${C.gold}" ${st(2)}/>
      </g>
      <g class="s3-roller">
        <rect x="458" y="432" width="204" height="22" rx="11" fill="${C.woodL}" ${st(2.4)}/>
        <circle cx="456" cy="443" r="9" fill="${C.gold}" ${st(2)}/><circle cx="664" cy="443" r="9" fill="${C.gold}" ${st(2)}/>
      </g>

      <ellipse cx="712" cy="594" rx="44" ry="7" fill="${C.ink}" opacity=".15"/>
      ${abi({ x: 712, y: 592, s: 0.92, arms: [112, 8], head: { face: 'proud', cls: 'nod' }, id: true })}
      <path d="M432 598 q8 -14 16 0 M748 598 q6 -12 12 0 M600 598 q6 -10 12 0" fill="none" stroke="${C.green}" stroke-width="2.6" stroke-linecap="round"/>
    `);
  },

  text() {
    return paras(
      'Çocuk doğduğunda abisi demiş ki: "Adı Bekir olsun." Böylece çocuk dünyanın en havalı ismine sahip olmuş. Abisinin adı ise annesinin rüyasında gördüğü Kadir ile doğduğu gün bir anda çıkan borandan gelirmiş; yani çok da düşünmemişler, ne denk geldiyse isim olarak koymuşlar. Ama çocuğun ismini abisi özenle düşünüp en havalı ismi seçmiş.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  }
};
