/* Sahne 9 — Görünmez Kalkan (duygusal kırılma, gece temasına geçiş) */
import { C, st, bleed, svg, abi, bekir, starField, star5, rimFilter, paras } from './shared.js';

function city(x0, flip = false) {
  const s = flip ? -1 : 1;
  const X = (x) => x0 + x * s;
  const houses = [
    [0, 0, 34, 30], [36, -6, 28, 36], [66, 4, 30, 26], [98, -14, 26, 44], [126, 2, 34, 28], [162, -2, 28, 32]
  ];
  let out = '';
  houses.forEach(([x, y, w, h], i) => {
    const bx = flip ? X(x) - w : X(x);
    const top = 340 + y - h;
    out += `<rect x="${bx}" y="${top}" width="${w}" height="${h + 30}" fill="#13213D" ${st(1.6, '#2B4170')}/>`;
    out += `<path d="M${bx - 3} ${top} L${bx + w / 2} ${top - 14} L${bx + w + 3} ${top}Z" fill="#13213D" ${st(1.6, '#2B4170')}/>`;
    out += `<rect class="win" style="--d:${(i * 0.7).toFixed(1)}s" x="${bx + w / 2 - 4}" y="${top + 8}" width="8" height="9" rx="1.5" fill="${C.gold}"/>`;
  });
  const dome = flip ? X(110) : X(110);
  out += `<path d="M${dome - 16} ${318} C${dome - 16} ${296} ${dome + 16} ${296} ${dome + 16} ${318}Z" fill="#13213D" ${st(1.6, '#2B4170')}/>`;
  out += `<path d="M${X(196)} 344 V290 M${X(196)} 290 l0 -8" stroke="#13213D" stroke-width="6" stroke-linecap="round"/>`;
  return out;
}

function starLine() {
  const P = (t) => {
    const x = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 400 + t * t * 650;
    const y = (1 - t) * (1 - t) * 300 + 2 * (1 - t) * t * 20 + t * t * 300;
    return [x, y];
  };
  let stars = '';
  for (let i = 1; i < 10; i++) {
    const [x, y] = P(i / 10);
    stars += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path class="s9-node" style="--d:${(i * 0.18).toFixed(2)}s" d="${star5(0, 0, i % 2 ? 7 : 5)}" fill="${C.goldL}"/></g>`;
  }
  return `
    <path d="M150 300 Q400 20 650 300" fill="none" stroke="${C.gold}" stroke-width="16" opacity=".16" filter="url(#s9-blur)"/>
    <path class="s9-line" d="M150 300 Q400 20 650 300" fill="none" stroke="${C.goldL}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 12"/>
    <path class="s9-pulse" d="M150 300 Q400 20 650 300" fill="none" stroke="#FFF4D9" stroke-width="4" stroke-linecap="round" pathLength="100" stroke-dasharray="8 92"/>
    ${stars}
    <circle cx="150" cy="300" r="7" fill="${C.goldL}" class="glow-pulse"/><circle cx="650" cy="300" r="7" fill="${C.goldL}" class="glow-pulse"/>`;
}

export default {
  n: 9,
  phase: 'night',
  title: 'Görünmez Kalkan',
  bg: '#14233F',

  svg() {
    return svg(9, 'Yıldızlı gece. Önde, sıcak altın ışıkla çevrili abinin silueti küçük kardeşinin önünde bir kalkan gibi duruyor ve karanlık bir gölge bulutunu uzaklaştırıyor. Arkada iki uzak şehir arasında gökyüzünden geçen altın bir yıldız hattı nabız gibi parlıyor.', `
      <defs>
        <linearGradient id="s9-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A2B4C"/><stop offset="1" stop-color="#0D172A"/></linearGradient>
        <radialGradient id="s9-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="${C.gold}" stop-opacity=".55"/><stop offset=".5" stop-color="${C.gold}" stop-opacity=".18"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="s9-shield" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#FFE7A0" stop-opacity=".1"/><stop offset=".7" stop-color="${C.gold}" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4D9" stop-opacity=".9"/>
        </linearGradient>
        <radialGradient id="s9-shadow" cx="45%" cy="45%" r="60%">
          <stop offset="0" stop-color="#3A2E58"/><stop offset="1" stop-color="#1A1430"/>
        </radialGradient>
        <filter id="s9-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
        ${rimFilter('s9-rim', { body: '#0F1A31', blur: 7, dilate: 2.6 })}
        ${rimFilter('s9-rim-soft', { body: '#15223E', blur: 5, dilate: 2 })}
      </defs>
      ${bleed('url(#s9-sky)')}
      ${starField(70, [-200, -200, 1000, 380], 9, { color: C.cream, rmin: 1, rmax: 2.6 })}
      <path d="M92 64 a22 22 0 1 0 26 30 a17 17 0 1 1 -26 -30Z" fill="${C.goldL}" opacity=".9"/>

      <!-- uzak şehirler ve yıldız hattı -->
      <path d="M-700 360 C-300 350 -40 330 60 330 C160 330 240 340 300 372 L-700 400Z" fill="#172848"/>
      <path d="M1500 360 C1100 350 840 330 740 330 C640 330 560 340 500 372 L1500 400Z" fill="#172848"/>
      ${city(30)}${city(770, true)}
      ${starLine()}

      <!-- orta tepeler -->
      <path d="M-700 430 C-200 400 120 390 400 410 C680 430 1000 400 1500 420 V1300 H-700Z" fill="#14223F"/>
      <path d="M-700 540 C-100 520 200 548 400 552 C640 556 1000 528 1500 540 V1300 H-700Z" fill="#0E1A31"/>
      <path d="M60 560 q6 -14 12 0 M640 566 q6 -14 12 0 M720 552 q5 -12 10 0 M180 572 q6 -14 12 0" fill="none" stroke="#1F3159" stroke-width="2.6" stroke-linecap="round"/>

      <!-- karanlık gölge -->
      <g transform="translate(676 420)"><g class="s9-shadow">
        <path d="M-70 40 C-96 30 -92 -10 -66 -14 C-70 -50 -30 -66 -8 -44 C4 -70 54 -66 58 -34 C86 -34 96 6 72 18 C84 40 60 60 40 48 C30 66 -6 66 -14 50 C-30 64 -62 60 -70 40Z" fill="url(#s9-shadow)" stroke="#4B3D70" stroke-width="2"/>
        <path d="M-40 52 C-44 70 -36 84 -46 96 M10 54 C12 74 4 86 12 100 M48 46 C56 64 50 76 60 86" fill="none" stroke="#2A2140" stroke-width="7" stroke-linecap="round"/>
        <path d="M-30 -6 L-10 2 L-30 6Z M30 -6 L10 2 L30 6Z" fill="#C9B8F0"/>
        <path d="M-14 26 Q0 18 14 26" fill="none" stroke="#C9B8F0" stroke-width="2.4" stroke-linecap="round"/>
      </g></g>

      <!-- altın aura + kalkan -->
      <ellipse class="glow-pulse" cx="440" cy="440" rx="190" ry="230" fill="url(#s9-aura)"/>
      <g class="s9-waves">
        <path class="s9-wave w1" d="M560 300 C620 340 620 470 560 510" fill="none" stroke="${C.goldL}" stroke-width="3" stroke-linecap="round"/>
        <path class="s9-wave w2" d="M560 300 C620 340 620 470 560 510" fill="none" stroke="${C.goldL}" stroke-width="3" stroke-linecap="round"/>
      </g>
      <g class="s9-shield"><path d="M548 286 C612 320 618 486 548 516 C586 470 588 336 548 286Z" fill="url(#s9-shield)" stroke="#FFE7A0" stroke-width="2.4"/></g>

      <!-- kardeş ve koruyucu abi -->
      <g filter="url(#s9-rim-soft)">${bekir({ x: 330, y: 598, s: 1.02, arms: [6, -24] })}</g>
      <g filter="url(#s9-rim)">${abi({ x: 438, y: 598, s: 1.36, arms: [34, 92], id: true })}</g>

      ${Array.from({ length: 9 }, (_, i) => `<circle class="s9-fly" style="--d:${(i * -1.3).toFixed(1)}s;--x:${((i % 3) - 1) * 30}px" cx="${120 + i * 70}" cy="${470 + (i % 4) * 26}" r="3" fill="#FFE7A0"/>`).join('')}
    `);
  },

  text() {
    return paras(
      'Abisi çok hilebaz olsa bile çocuk abisini çok severmiş. Çünkü o, dünyanın en güçlü, en yakışıklı ve en zeki abisiymiş. Küçükken abisi onu hep kötülüklerden korurmuş. Bir gün başka bir çocuk kardeşine sataşınca abisi diğer çocuğu biraz tartaklamış. Çocuk hep bilirmiş: Eğer bir problem olursa abisi onu mutlaka her şeyden korur. Çok uzaklardayken bile çocuk abisinden güç alırmış. Bazen bir problem olduğunda, "Abim olsa nasıl çözerdi?" diye düşünürmüş.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  }
};
