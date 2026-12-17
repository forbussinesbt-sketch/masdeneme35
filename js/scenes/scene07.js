/* Sahne 7 — Osmanlı Tokadıyla Tarih */
import { C, st, bleed, svg, abi, bekir, sparkle, star5, paras } from './shared.js';

const kavuk = `<g class="s7-kavuk">
  <path d="M-11 -58 C-11 -76 11 -76 11 -58Z" fill="${C.red}" ${st(2.2)}/>
  <path d="M-28 -14 C-34 -40 -22 -62 0 -64 C22 -62 34 -40 28 -14 C14 -21 -14 -21 -28 -14Z" fill="${C.white}" ${st(2.5)}/>
  <path d="M-26 -24 C-12 -40 10 -48 26 -44 M-28 -34 C-12 -50 8 -58 22 -56 M-22 -18 C-4 -32 14 -36 28 -28" fill="none" stroke="#D9CDB2" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M3 -38 C8 -56 20 -66 15 -80" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
  <path d="M3 -38 C8 -56 20 -66 15 -80" fill="none" stroke="${C.cream}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="2" cy="-34" r="6" fill="${C.gold}" ${st(1.8)}/><circle cx="2" cy="-34" r="2.6" fill="${C.green}"/>
</g>`;

function burst(r1, r2, n = 14) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 ? r2 : r1 * (0.85 + ((i * 37) % 10) / 40);
    d += (i ? 'L' : 'M') + (Math.cos(a) * r * 1.3).toFixed(1) + ' ' + (Math.sin(a) * r).toFixed(1);
  }
  return d + 'Z';
}

const FLY = [
  ['1453', -150, -190, -18, 0], ['1071', 150, -210, 14, 0.06], ['1299', -230, -80, -26, 0.12],
  ['1517', 220, -110, 22, 0.04], ['map', -90, -250, 30, 0.1], ['map2', 110, -260, -24, 0.16], ['paper', 260, -230, 40, 0.08]
];

function flyer([what, x, y, r, d]) {
  let inner;
  if (what === 'map' || what === 'map2') {
    inner = `<rect x="-22" y="-16" width="44" height="32" rx="2" fill="#F6E3B4" ${st(1.8)}/>
      <path d="M-16 4 C-10 -8 -2 2 4 -6 C10 -12 14 -2 18 -6" fill="none" stroke="${C.green}" stroke-width="2"/>
      <path d="M-14 10 l6 -4 l6 3 l8 -6" fill="none" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="2 3"/>
      ${what === 'map' ? `<path d="${star5(10, 6, 4)}" fill="${C.red}"/>` : ''}`;
  } else if (what === 'paper') {
    inner = `<rect x="-16" y="-20" width="32" height="40" rx="2" fill="#fff" ${st(1.8)}/><path d="M-10 -10 H10 M-10 -2 H10 M-10 6 H4" stroke="${C.wood}" stroke-width="1.6"/>`;
  } else {
    inner = `<text text-anchor="middle" y="9" class="title-font" font-weight="800" font-size="26" fill="${C.navy}" stroke="${C.cream}" stroke-width="5" paint-order="stroke">${what}</text>`;
  }
  return `<g transform="translate(400 430)"><g class="s7-fly" style="--x:${x}px;--y:${y}px;--r:${r}deg;--d:${d}s">${inner}</g></g>`;
}

export default {
  n: 7,
  phase: 'day',
  title: 'Osmanlı Tokadıyla Tarih',
  bg: '#F4E1B8',
  tappable: true,
  replay: 'bir tokat daha',

  svg() {
    const books = [[612, '#C8372D'], [632, C.green], [650, '#3E6DB5'], [672, C.gold], [690, C.wood], [710, '#7D5A8C'], [728, C.green]]
      .map(([x, c], i) => `<rect x="${x}" y="${150 - (i % 3) * 6}" width="${16 + (i % 2) * 3}" height="${58 + (i % 3) * 6}" rx="2" fill="${c}" ${st(2)}/>`).join('')
      + [[612, C.gold], [634, '#C8372D'], [656, C.green], [680, '#3E6DB5'], [700, C.wood]]
      .map(([x, c], i) => `<rect x="${x}" y="${262 - (i % 2) * 8}" width="${18 + (i % 3) * 2}" height="${56 + (i % 2) * 8}" rx="2" fill="${c}" ${st(2)}/>`).join('');

    return svg(7, 'Bir çalışma masasında açık büyük bir tarih kitabı. Küçük kardeşin başında sevimli, minik bir Osmanlı kavuğu belirir; elini havaya kaldırıp PAF! diye abisine tarih tokadı atar. Şaşkın abi gözlerini kısar, havaya 1453, 1071 gibi tarihler ve harita notları uçuşur.', `
      <defs>
        <pattern id="s7-wall" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#F4E1B8"/><rect width="20" height="40" fill="#F0D9AA"/>
          <circle cx="10" cy="20" r="1.6" fill="${C.wood}" opacity=".18"/>
        </pattern>
        <linearGradient id="s7-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE0F0"/><stop offset="1" stop-color="#FFF1D2"/></linearGradient>
      </defs>
      ${bleed('url(#s7-wall)')}

      <!-- pencere: şehir -->
      <rect x="52" y="86" width="186" height="214" rx="10" fill="${C.woodD}" ${st(2.6)}/>
      <rect x="64" y="98" width="162" height="190" rx="6" fill="url(#s7-day)" ${st(2)}/>
      <g>
        <path d="M64 236 H96 V206 H118 V224 H134 V190 C134 176 156 176 156 190 V232 H176 V214 H200 V240 H226 V288 H64Z" fill="#C9B79A" ${st(1.8)}/>
        <path d="M145 190 V168" ${st(2)}/><circle cx="145" cy="165" r="3" fill="${C.gold}"/>
        <path d="M104 214 h6 M184 222 h6 M72 246 h6 M210 250 h6" stroke="${C.gold}" stroke-width="4"/>
      </g>
      <path d="M145 98 V288 M64 192 H226" stroke="${C.woodD}" stroke-width="6"/>
      <rect x="40" y="298" width="210" height="14" rx="4" fill="${C.woodL}" ${st(2.2)}/>
      <g class="drift" style="--d:-6s"><path d="M90 130 c4 -10 18 -10 20 -2 c8 -4 16 2 12 8 h-34z" fill="#fff" opacity=".9"/></g>

      <!-- duvar haritası -->
      <g transform="translate(400 132) rotate(-2)">
        <rect x="-96" y="-64" width="192" height="128" rx="4" fill="${C.woodL}" ${st(2.6)}/>
        <rect x="-84" y="-52" width="168" height="104" fill="#F6E3B4" ${st(1.8)}/>
        <path d="M-74 -10 C-54 -30 -30 -6 -8 -20 C14 -34 40 -14 62 -26 L74 -20 L74 40 L-74 40Z" fill="#CFE0B5" ${st(1.6)}/>
        <path d="M-60 26 C-30 10 0 22 30 8 C46 0 60 6 70 0" fill="none" stroke="${C.red}" stroke-width="2" stroke-dasharray="3 4"/>
        <path d="${star5(30, 8, 7)}" fill="${C.red}" ${st(1.2)}/>
        <text x="30" y="-30" text-anchor="middle" class="hand" font-size="20" font-weight="700" fill="${C.navy}">1453!</text>
        <circle cx="0" cy="-62" r="5" fill="${C.red}" ${st(1.6)}/>
      </g>

      <!-- kitaplık -->
      <rect x="596" y="74" width="156" height="262" rx="6" fill="${C.wood}" ${st(2.6)}/>
      <rect x="604" y="82" width="140" height="122" fill="#6A4220"/>
      <rect x="604" y="212" width="140" height="116" fill="#6A4220"/>
      ${books}
      <path d="M596 206 H752 M596 330 H752" stroke="${C.ink}" stroke-width="3"/>
      <g transform="translate(726 112)"><path d="M-8 18 L-2 -10 L8 -10 L14 18Z" fill="#B9BEC9" ${st(1.6)}/><circle cx="3" cy="-14" r="5" fill="${C.gold}" ${st(1.4)}/></g>

      <!-- karakterler (masanın arkasında) -->
      ${bekir({ x: 262, y: 552, s: 1.3, arms: [8, 6], cls: 's7-bekir', head: { face: 'grin' }, hat: kavuk, id: true })}
      ${abi({ x: 548, y: 586, s: 1.25, arms: [8, 6], cls: 's7-abi', head: { face: 'squint', extra: `
          <g class="s7-mark"><ellipse cx="-17" cy="12" rx="8" ry="6.5" fill="#F06A6A" opacity=".75"/>
          <path d="M-24 4 l-3 -6 M-20 2 l-1 -7 M-15 2 l1 -7 M-11 4 l3 -6" stroke="#F06A6A" stroke-width="3" stroke-linecap="round" opacity=".75"/></g>` }, id: true })}
      <g transform="translate(548 290)"><g class="s7-dizzy">
        ${[0, 120, 240].map((a) => `<path d="${star5(Math.cos(a * Math.PI / 180) * 42, Math.sin(a * Math.PI / 180) * 12, 7)}" fill="${C.gold}" ${st(1.4)}/>`).join('')}
      </g></g>

      <!-- masa -->
      <path d="M-700 470 L1500 470 L1500 494 L-700 494Z" fill="${C.woodL}" ${st(2.6)}/>
      <rect x="-700" y="494" width="2200" height="800" fill="${C.wood}" ${st(2.6)}/>
      <rect x="120" y="512" width="200" height="74" rx="6" fill="none" stroke="${C.woodD}" stroke-width="3"/>
      <rect x="480" y="512" width="200" height="74" rx="6" fill="none" stroke="${C.woodD}" stroke-width="3"/>
      <circle cx="220" cy="549" r="7" fill="${C.gold}" ${st(1.8)}/><circle cx="580" cy="549" r="7" fill="${C.gold}" ${st(1.8)}/>
      <!-- defterler, mürekkep, kum saati -->
      <rect x="118" y="448" width="92" height="14" rx="3" fill="#3E6DB5" ${st(2)}/>
      <rect x="126" y="436" width="84" height="14" rx="3" fill="${C.red}" ${st(2)}/>
      <rect x="114" y="460" width="100" height="12" rx="3" fill="${C.green}" ${st(2)}/>
      <g transform="translate(640 448)">
        <path d="M-14 22 L-16 0 C-16 -6 16 -6 16 0 L14 22Z" fill="#2E2A3A" ${st(2)}/>
        <path d="M2 -4 C10 -30 30 -50 44 -62 C32 -40 18 -22 6 -2Z" fill="#fff" ${st(1.8)}/>
      </g>
      <g transform="translate(712 446)">
        <path d="M-14 -24 H14 M-14 24 H14" ${st(4)}/>
        <path d="M-11 -22 C-11 -6 11 -6 11 -22 Z M-11 22 C-11 6 11 6 11 22Z" fill="#FFF3C8" ${st(1.8)}/>
        <path d="M-6 20 C-4 14 4 14 6 20Z" fill="${C.gold}"/>
      </g>

      <!-- büyük tarih kitabı -->
      <g transform="translate(400 466)">
        <path d="M0 -26 C-26 -34 -70 -34 -96 -24 L-104 22 C-74 12 -30 12 0 22Z" fill="#FFF8E6" ${st(2.4)}/>
        <path d="M0 -26 C26 -34 70 -34 96 -24 L104 22 C74 12 30 12 0 22Z" fill="#FFF8E6" ${st(2.4)}/>
        <path d="M0 -26 V22" ${st(2)}/>
        <path d="M-104 22 C-74 12 -30 12 0 22 C30 12 74 12 104 22 L106 28 C74 18 30 18 0 28 C-30 18 -74 18 -106 28Z" fill="${C.red}" ${st(2)}/>
        <path d="M-84 -8 C-70 -18 -56 0 -40 -12 C-30 -20 -20 -8 -14 -14" fill="none" stroke="${C.green}" stroke-width="2.4"/>
        <path d="M-80 6 l10 -6 l10 4 l14 -8" fill="none" stroke="${C.red}" stroke-width="1.8" stroke-dasharray="3 3"/>
        <text x="52" y="-8" text-anchor="middle" class="title-font" font-weight="800" font-size="13" fill="${C.ink}">TARİH</text>
        <path d="M24 2 H80 M24 10 H74" stroke="${C.wood}" stroke-width="1.6" opacity=".6"/>
      </g>

      ${FLY.map(flyer).join('')}

      <!-- PAF! -->
      <g transform="translate(408 318)"><g class="s7-paf">
        <path d="${burst(54, 30)}" fill="#FFF6D6" stroke="${C.red}" stroke-width="4" stroke-linejoin="round"/>
        <path d="${burst(38, 22, 10)}" fill="${C.gold}" opacity=".85"/>
        <text y="14" text-anchor="middle" class="hand" font-size="46" font-weight="700" fill="${C.red}" stroke="#fff" stroke-width="3" paint-order="stroke">PAF!</text>
      </g></g>
      <g class="s7-osm"><text x="112" y="352" text-anchor="middle" class="hand" font-size="24" font-weight="700" fill="${C.red}" transform="rotate(-8 112 352)">Osmanlı modu:</text>
        <text x="118" y="378" text-anchor="middle" class="hand" font-size="26" font-weight="700" fill="${C.green}" transform="rotate(-8 118 378)">AÇIK!</text></g>
    `);
  },

  text() {
    return paras(
      'Sonra çocukla abisi şehre taşınıp okula gitmişler. Çocuk çok zeki olduğu için her şeyi hemen anlarmış, abisi de öğrenebilsin diye arada soruları ona çözdürürmüş. Hele söz konusu tarih olunca abisini adeta tokatlarmış. Abisi bu tokatları, "İşte kardeşim Osmanlı oluyordu da savaş kazanınca bana tokat atıyordu..." falan da filan da diye anlatırmış. Öyle bile olsa derse çalışan abisiymiş; yani abisine tokatlaya tokatlaya tarih öğretmiş. Bu ifade çok da yanlış sayılmaz, değil mi?'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  animate(stage, ctx) {
    if (ctx.reduced) return;
    const fire = () => ctx.audio.paf();
    let t = setTimeout(function tick() { fire(); t = setTimeout(tick, 6000); }, 2440);
    return () => clearTimeout(t);
  }
};
