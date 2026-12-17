/* ==========================================================================
   Ortak çizim kütüphanesi — tüm sahneler aynı masal kitabından çıkmış gibi
   görünsün diye karakterler, palet ve süslemeler burada tek elden çizilir.
   Koordinat kuralı: Karakterlerin (0,0) noktası iki ayağının ortasıdır.
   ========================================================================== */

export const C = {
  ink: '#3A2618', navy: '#1A2B4C', night: '#0D172A',
  green: '#2D5A46', greenD: '#214437', greenL: '#3F7A60',
  wood: '#8B5A2B', woodD: '#6A4220', woodL: '#B07A45',
  gold: '#F2B749', goldD: '#D9952B', goldL: '#FFDC8E',
  cream: '#FFF4D9', creamD: '#F1DDB2',
  skin: '#F8D5B0', skinD: '#EAB78C', blush: '#F0948C',
  hair: '#1F1B24', hairL: '#4A4352',
  bHair: '#5B3824', bHairL: '#86593A',
  pants: '#7B4A24', bPants: '#2E4268', bPantsD: '#22324F',
  red: '#C8372D', rose: '#D9434F', tongue: '#F48FA5', tongueD: '#DD6A86',
  mouth: '#7E2A36', white: '#FFFDF6', purple: '#2A2140'
};

/** Kontur öznitelikleri */
export const st = (w = 2.6, c = C.ink) =>
  `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const f = (n) => Math.round(n * 10) / 10;

/** Tekrarlanabilir rastgelelik (her açılışta aynı yıldız düzeni) */
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Sahnenin dışına taşan (letterbox alanını da dolduran) arka plan */
export const bleed = (fill, extra = '') =>
  `<rect x="-700" y="-600" width="2200" height="1840" fill="${fill}" ${extra}/>`;

/* ----------------------------- Süsler ---------------------------------- */

export function star5(cx, cy, R, r = R * 0.45, rot = -90) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180;
    const rad = i % 2 ? r : R;
    d += (i ? 'L' : 'M') + f(cx + rad * Math.cos(a)) + ' ' + f(cy + rad * Math.sin(a));
  }
  return d + 'Z';
}

/** Dört köşeli masal parıltısı (merkez 0,0) */
export const sparklePath = (r) =>
  `M0 ${-r} Q${f(r * 0.12)} ${f(-r * 0.12)} ${r} 0 Q${f(r * 0.12)} ${f(r * 0.12)} 0 ${r} Q${f(-r * 0.12)} ${f(r * 0.12)} ${-r} 0 Q${f(-r * 0.12)} ${f(-r * 0.12)} 0 ${-r}Z`;

export function sparkle(x, y, r, o = {}) {
  const { fill = C.gold, cls = 'twinkle', d = 0, t = 2.6, stroke = '' } = o;
  return `<g transform="translate(${f(x)} ${f(y)})"><path class="${cls}" style="--d:${f(d)}s;--t:${f(t)}s" d="${sparklePath(r)}" fill="${fill}" ${stroke}/></g>`;
}

export function starShape(x, y, R, o = {}) {
  const { fill = C.gold, cls = 'twinkle', d = 0, t = 3, stroke = st(1.6) } = o;
  return `<g transform="translate(${f(x)} ${f(y)})"><path class="${cls}" style="--d:${f(d)}s;--t:${f(t)}s" d="${star5(0, 0, R)}" fill="${fill}" ${stroke}/></g>`;
}

/** Belirli bir kutuya rastgele yıldız/parıltı serpiştirir */
export function starField(n, box, seed, o = {}) {
  const R = rng(seed);
  const { color = C.gold, rmin = 1.2, rmax = 3, kind = 'mix', tmin = 1.8, tmax = 4.2 } = o;
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = box[0] + R() * (box[2] - box[0]);
    const y = box[1] + R() * (box[3] - box[1]);
    const r = rmin + R() * (rmax - rmin);
    const d = R() * 4, t = tmin + R() * (tmax - tmin);
    const k = kind === 'mix' ? (R() < 0.7 ? 'dot' : 'spark') : kind;
    if (k === 'dot') {
      out += `<circle class="twinkle" style="--d:${f(d)}s;--t:${f(t)}s" cx="${f(x)}" cy="${f(y)}" r="${f(r * 0.6)}" fill="${color}"/>`;
    } else {
      out += sparkle(x, y, r * 2.2, { fill: color, d, t });
    }
  }
  return out;
}

/** Çizgi roman / el yazısı konuşma balonu */
export function bubble(x, y, w, h, text, o = {}) {
  const { tail = 'bl', size = 30, fill = C.white, color = C.navy, cls = '', font = 'hand', rot = 0 } = o;
  const tails = {
    bl: `M${-w * 0.22} ${h / 2 - 4} L${-w * 0.34} ${h / 2 + 22} L${-w * 0.06} ${h / 2 - 2}`,
    br: `M${w * 0.22} ${h / 2 - 4} L${w * 0.34} ${h / 2 + 22} L${w * 0.06} ${h / 2 - 2}`,
    b: `M${-10} ${h / 2 - 3} L${4} ${h / 2 + 24} L${12} ${h / 2 - 3}`
  };
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="${cls}">
    <path d="${tails[tail]}" fill="${fill}" ${st(2.4)}/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" ${st(2.6)}/>
    <path d="${tails[tail]}" fill="${fill}" stroke="none" transform="translate(0 -3)"/>
    <text class="${font}" x="0" y="${size * 0.34}" text-anchor="middle" font-size="${size}" fill="${color}" font-weight="700">${text}</text>
  </g></g>`;
}

/** Kalın, konturlu uzuv çizgisi (kol/bacak gibi) */
export const limb = (d, color, w = 12, inkW = 3) =>
  `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + inkW * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

/* --------------------------- Yüz parçaları ----------------------------- */

function eye(kind, x, y, s = 1) {
  const g = (i) => `<g transform="translate(${x} ${y}) scale(${s})">${i}</g>`;
  switch (kind) {
    case 'big':
      return g(`<ellipse rx="8.5" ry="9.5" fill="${C.white}" ${st(2)}/><circle cx="0.6" cy="1" r="5.4" fill="${C.navy}"/><circle cx="2.6" cy="-1.6" r="2.1" fill="#fff"/><circle cx="-1.6" cy="3.2" r="1" fill="#fff"/>`);
    case 'happy':
      return g(`<path d="M-4.6 1.6 Q0 -4.6 4.6 1.6" fill="none" ${st(2.5)}/>`);
    case 'closed':
      return g(`<path d="M-4.6 -0.6 Q0 3.6 4.6 -0.6" fill="none" ${st(2.3)}/>`);
    case 'squintL':
      return g(`<path d="M-5 -3.6 L3 0 L-5 3.6" fill="none" ${st(2.5)}/>`);
    case 'squintR':
      return g(`<path d="M5 -3.6 L-3 0 L5 3.6" fill="none" ${st(2.5)}/>`);
    case 'sly':
      return g(`<path d="M-4.8 -0.6 Q0 6.4 4.8 -0.6 Z" fill="${C.navy}"/><path d="M-6.2 -0.6 L6.2 -1.8" fill="none" ${st(2.3)}/><circle cx="1.8" cy="1.6" r="1" fill="#fff"/>`);
    case 'round':
      return g(`<circle r="4.4" fill="${C.white}" ${st(1.6)}/><circle r="2.6" fill="${C.navy}"/>`);
    case 'starry':
      return g(`<ellipse rx="4.6" ry="5.6" fill="${C.navy}"/><path d="${sparklePath(3.4)}" fill="${C.goldL}" transform="translate(0.6 -0.8)"/>`);
    default:
      return g(`<ellipse rx="3.9" ry="4.9" fill="${C.navy}"/><circle cx="1.3" cy="-1.8" r="1.45" fill="#fff"/>`);
  }
}

function mouthShape(kind, y) {
  switch (kind) {
    case 'grin':
      return `<path d="M-9.5 ${y - 2} Q0 ${y + 12} 9.5 ${y - 2} Z" fill="${C.mouth}" ${st(2.2)}/><path d="M-7.4 ${y - 1} L7.4 ${y - 1} Q6.8 ${y + 2.4} 5.4 ${y + 2.6} L-5.4 ${y + 2.6} Q-6.8 ${y + 2.4} -7.4 ${y - 1}Z" fill="#fff"/><path d="M-4 ${y + 6.4} Q0 ${y + 4} 4 ${y + 6.4}" fill="${C.tongue}"/>`;
    case 'open':
      return `<ellipse cx="0" cy="${y + 2}" rx="5" ry="6" fill="${C.mouth}" ${st(2.2)}/>`;
    case 'wow':
      return `<path d="M-10 ${y - 3} Q0 ${y - 7} 10 ${y - 3} Q9 ${y + 13} 0 ${y + 14} Q-9 ${y + 13} -10 ${y - 3}Z" fill="${C.mouth}" ${st(2.3)}/>`;
    case 'smirk':
      return `<path d="M-7 ${y + 1} Q2 ${y + 6} 9 ${y - 4}" fill="none" ${st(2.5)}/><path d="M8 ${y - 6} l2.5 3" fill="none" ${st(2)}/>`;
    case 'wavy':
      return `<path d="M-8 ${y + 2} q4 -4 8 0 t8 0" fill="none" ${st(2.4)}/>`;
    case 'small':
      return `<path d="M-4 ${y} Q0 ${y + 3.5} 4 ${y}" fill="none" ${st(2.2)}/>`;
    case 'big':
      return `<path d="M-10 ${y - 2} Q0 ${y + 13} 10 ${y - 2} Q0 ${y + 3} -10 ${y - 2}Z" fill="${C.mouth}" ${st(2.3)}/><path d="M-4.6 ${y + 6.4} Q0 ${y + 3.6} 4.6 ${y + 6.4} Q0 ${y + 9} -4.6 ${y + 6.4}Z" fill="${C.tongue}"/>`;
    default:
      return `<path d="M-8 ${y} Q0 ${y + 8.5} 8 ${y}" fill="none" ${st(2.5)}/>`;
  }
}

const BROWS = {
  norm: (y) => `M-16 ${y} Q-11 ${y - 3.5} -6 ${y - 0.5} M6 ${y - 0.5} Q11 ${y - 3.5} 16 ${y}`,
  up: (y) => `M-17 ${y - 4} Q-11 ${y - 9} -5 ${y - 5} M5 ${y - 5} Q11 ${y - 9} 17 ${y - 4}`,
  sly: (y) => `M-16 ${y - 4} L-6 ${y} M6 ${y} L16 ${y - 4}`,
  muzip: (y) => `M-15 ${y} Q-10 ${y - 2.5} -5 ${y} M5 ${y - 4} Q10 ${y - 9} 15 ${y - 4}`,
  squint: (y) => `M-16 ${y - 1} L-6 ${y + 2} M6 ${y - 4} Q11 ${y - 8} 16 ${y - 3}`,
  worry: (y) => `M-16 ${y + 1} L-6 ${y - 4} M6 ${y - 4} L16 ${y + 1}`
};

const FACES = {
  smile: { eyes: ['dot', 'dot'], brows: 'norm', mouth: 'smile' },
  proud: { eyes: ['happy', 'happy'], brows: 'up', mouth: 'smile' },
  grin: { eyes: ['dot', 'dot'], brows: 'muzip', mouth: 'grin' },
  happy: { eyes: ['happy', 'happy'], brows: 'norm', mouth: 'big' },
  wow: { eyes: ['big', 'big'], brows: 'up', mouth: 'small' },
  shock: { eyes: ['round', 'round'], brows: 'up', mouth: 'open' },
  squint: { eyes: ['squintL', 'squintR'], brows: 'squint', mouth: 'wavy' },
  sly: { eyes: ['sly', 'sly'], brows: 'sly', mouth: 'smirk' },
  muzip: { eyes: ['dot', 'dot'], brows: 'muzip', mouth: 'smirk' },
  starry: { eyes: ['starry', 'starry'], brows: 'up', mouth: 'big' },
  wink: { eyes: ['dot', 'happy'], brows: 'muzip', mouth: 'grin' },
  worry: { eyes: ['dot', 'dot'], brows: 'worry', mouth: 'wavy' }
};

function faceParts(o, geo) {
  const P = { ...FACES[o.face || 'smile'] };
  const eyes = o.eyes || P.eyes;
  const look = o.look || 0;
  const ey = geo.eyeY, ex = geo.eyeX;
  return `
    <path d="${BROWS[o.brows || P.brows](geo.browY)}" fill="none" ${st(2.4)}/>
    <g class="gozler blink ${geo.eyesCls}" ${o.id ? `id="${geo.eyesId}"` : ''}>
      <g class="goz-bak" transform="translate(${look} 0)">${eye(eyes[0], -ex, ey, geo.eyeS)}${eye(eyes[1], ex, ey, geo.eyeS)}</g>
    </g>
    <ellipse cx="${-geo.cheekX}" cy="${geo.cheekY}" rx="5.6" ry="3.4" fill="${C.blush}" opacity=".62"/>
    <ellipse cx="${geo.cheekX}" cy="${geo.cheekY}" rx="5.6" ry="3.4" fill="${C.blush}" opacity=".62"/>
    ${geo.nose}
    <g class="agiz">${o.mouthSvg || mouthShape(o.mouth || P.mouth, geo.mouthY)}</g>`;
}

/* ------------------------------ ABİ ------------------------------------ */
/* Kadir Boran: dağınık siyah saç, orman yeşili düğmeli kazak, kahve pantolon */

export function abiHead(o = {}) {
  const geo = {
    eyeY: 3, eyeX: 10.5, eyeS: 1, browY: -7.5, cheekX: 17, cheekY: 13, mouthY: 19,
    eyesCls: 'abi-gozler', eyesId: 'abi-gozler',
    nose: `<path d="M-1.2 8.6 Q2.2 11.6 -0.6 14" fill="none" ${st(2)}/>`
  };
  return `<g class="abi-bas ${o.cls || ''}" ${o.id ? 'id="abi-bas"' : ''}>
    <ellipse cx="-27.5" cy="4" rx="6.4" ry="8.4" fill="${C.skin}" ${st(2.4)}/>
    <ellipse cx="27.5" cy="4" rx="6.4" ry="8.4" fill="${C.skin}" ${st(2.4)}/>
    <path d="M-26 5 q2 -3 3 1 M26 5 q-2 -3 -3 1" fill="none" ${st(1.6)}/>
    <ellipse rx="28" ry="31" fill="${C.skin}" ${st(2.6)}/>
    <path d="M14 -24 Q32 -2 16 26 Q24 2 14 -24Z" fill="${C.skinD}" opacity=".45"/>
    <path d="M-29 6 C-35 -12 -31 -28 -19 -35 L-24 -47 L-9 -40 L-4 -52 L5 -40 L19 -47 L17 -33 C29 -27 34 -12 29 6 C27 -4 22 -12 14 -14 L11 -9 L5 -15 L-1 -10 L-5 -16 L-11 -10 C-15 -15 -22 -12 -25 -4 C-27 0 -28 3 -29 6Z" fill="${C.hair}" ${st(2.4)}/>
    <path d="M-15 -29 Q-5 -35 7 -32 M-25 -12 Q-24 -22 -18 -27" fill="none" stroke="${C.hairL}" stroke-width="2.6" stroke-linecap="round"/>
    ${faceParts(o, geo)}
    ${o.extra || ''}
  </g>`;
}

function abiArm(angle, extra = '', side = 'sol') {
  return `<g class="abi-kol abi-kol-${side}"><g transform="rotate(${angle} -27 -132)"><g class="kol-anim">
    <path d="M-23 -139 C-37 -137 -43 -124 -43 -108 L-42 -90 L-29 -90 L-29 -110 C-29 -119 -27 -125 -22 -128 Z" fill="${C.green}" ${st(2.5)}/>
    <path d="M-38 -126 Q-41 -112 -40 -98" fill="none" stroke="${C.greenL}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>
    <rect x="-43.5" y="-95" width="15" height="9" rx="3.5" fill="${C.greenD}" ${st(2.2)}/>
    <circle cx="-36" cy="-79" r="7.6" fill="${C.skin}" ${st(2.4)}/>
    ${extra}
  </g></g></g>`;
}

function abiLeg(angle, side) {
  const s = side === 'sol' ? 1 : -1;
  const p = (x) => x * s;
  return `<g class="abi-bacak-${side}"><g transform="rotate(${angle} ${p(-12)} -80)">
    <path d="M${p(-23)} -82 L${p(-24)} -13 Q${p(-24)} -9 ${p(-20)} -9 L${p(-7)} -9 Q${p(-3)} -9 ${p(-3)} -13 L${p(-1)} -82 Z" fill="${C.pants}" ${st(2.5)}/>
    <path d="M${p(-17)} -70 L${p(-18)} -20" fill="none" stroke="#653B1C" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <path d="M${p(-27)} -11 C${p(-29)} -2 ${p(-25)} 0 ${p(-17)} 0 L${p(-3)} 0 C${p(0)} 0 ${p(0)} -5 ${p(-3)} -11 Z" fill="${C.ink}" ${st(2)}/>
    <path d="M${p(-23)} -7 L${p(-12)} -7" stroke="#6b5040" stroke-width="2" stroke-linecap="round"/>
  </g></g>`;
}

export function abiTorso() {
  return `
    <rect x="-8" y="-152" width="16" height="24" rx="6" fill="${C.skinD}" ${st(2.4)}/>
    <path d="M-31 -126 C-31 -136 -20 -141 -10 -141 L10 -141 C20 -141 31 -136 31 -126 L28 -84 C28 -80 26 -78 22 -78 L-22 -78 C-26 -78 -28 -80 -28 -84 Z" fill="${C.green}" ${st(2.6)}/>
    <path d="M19 -139 C27 -135 31 -131 31 -126 L28 -90 L21 -90 C24 -105 24 -121 19 -139Z" fill="${C.greenD}" opacity=".5"/>
    <path d="M-28 -89 L28 -89 L28 -82 C28 -79 26 -78 22 -78 L-22 -78 C-26 -78 -28 -79 -28 -82 Z" fill="${C.greenD}" ${st(2.2)}/>
    <path d="M-20 -88 v8 M-13 -88 v8 M-6 -88 v8 M6 -88 v8 M13 -88 v8 M20 -88 v8" stroke="${C.greenL}" stroke-width="1.3" opacity=".75"/>
    <path d="M0 -125 L0 -90" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M-12 -141 L0 -125 L12 -141 L7 -145 L0 -134 L-7 -145 Z" fill="${C.cream}" ${st(2.2)}/>
    <circle cx="0" cy="-117" r="2.9" fill="${C.gold}" ${st(1.3)}/>
    <circle cx="0" cy="-106" r="2.9" fill="${C.gold}" ${st(1.3)}/>
    <circle cx="0" cy="-95" r="2.9" fill="${C.gold}" ${st(1.3)}/>`;
}

/**
 * Ayakta abi.
 * arms: [sol, sağ] derece — pozitif değer kolu dışarı/yukarı kaldırır.
 */
export function abi(o = {}) {
  const {
    x = 0, y = 0, s = 1, flip = false, cls = '', arms = [6, 6], legs = [0, 0],
    head = {}, handL = '', handR = '', headAlt = null, breathe = true, id = false, lean = 0
  } = o;
  const sx = flip ? -s : s;
  return `<g transform="translate(${x} ${y}) scale(${sx} ${s})"><g class="abi ${cls}" ${id ? 'id="abi"' : ''}>
    <g class="${breathe ? 'breathe' : ''}"><g transform="rotate(${lean} 0 -10)">
      ${abiLeg(legs[0], 'sol')}${abiLeg(legs[1], 'sag')}
      ${abiTorso()}
      ${abiArm(arms[0], handL, 'sol')}
      <g transform="scale(-1 1)">${abiArm(arms[1], handR, 'sag')}</g>
      <g transform="translate(0 -178)"><g class="head-tilt">
        ${abiHead({ id, ...head, cls: `${head.cls || ''} ${headAlt ? 'face-a' : ''}` })}
        ${headAlt ? abiHead({ ...headAlt, cls: `${headAlt.cls || ''} face-b` }) : ''}
      </g></g>
    </g></g>
  </g></g>`;
}

/* ------------------------------ BEKİR ---------------------------------- */
/* Küçük kardeş: kahve dalgalı saç + perçem, altın sarısı kazak, krem yaka */

export function bekirHead(o = {}) {
  const geo = {
    eyeY: 3, eyeX: 9.2, eyeS: 0.92, browY: -6.5, cheekX: 15, cheekY: 11, mouthY: 15,
    eyesCls: 'bekir-gozler', eyesId: 'bekir-gozler',
    nose: `<path d="M-1 8 Q1.6 10 -0.4 12" fill="none" ${st(1.8)}/>`
  };
  return `<g class="bekir-bas ${o.cls || ''}" ${o.id ? 'id="bekir-bas"' : ''}>
    <ellipse cx="-24.5" cy="4" rx="5.6" ry="7.2" fill="${C.skin}" ${st(2.3)}/>
    <ellipse cx="24.5" cy="4" rx="5.6" ry="7.2" fill="${C.skin}" ${st(2.3)}/>
    <ellipse rx="25" ry="26.5" fill="${C.skin}" ${st(2.5)}/>
    <path d="M13 -20 Q28 -2 14 22 Q21 2 13 -20Z" fill="${C.skinD}" opacity=".45"/>
    <path d="M-26 5 C-31 -14 -20 -30 0 -30 C19 -30 31 -17 26 5 C24 -5 19 -11 12 -12 C6 -6 -4 -5 -9 -10 C-13 -6 -19 -7 -21 -10 C-24 -5 -25 0 -26 5Z" fill="${C.bHair}" ${st(2.3)}/>
    <path d="M1 -29 C-2 -41 11 -45 12 -37 C12.6 -33 7 -32 7 -36" fill="none" ${st(2.6)}/>
    <path d="M1 -29 C-2 -41 11 -45 12 -37" fill="none" stroke="${C.bHair}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M-14 -24 Q-4 -28 6 -26 M14 -24 Q20 -20 22 -12" fill="none" stroke="${C.bHairL}" stroke-width="2.4" stroke-linecap="round"/>
    ${faceParts(o, geo)}
    <circle cx="-16" cy="8" r="0.9" fill="${C.wood}" opacity=".6"/><circle cx="-13" cy="9.6" r="0.9" fill="${C.wood}" opacity=".6"/>
    <circle cx="16" cy="8" r="0.9" fill="${C.wood}" opacity=".6"/><circle cx="13" cy="9.6" r="0.9" fill="${C.wood}" opacity=".6"/>
    ${o.extra || ''}
  </g>`;
}

function bekirArm(angle, extra = '', side = 'sol') {
  return `<g class="bekir-kol bekir-kol-${side}"><g transform="rotate(${angle} -20 -98)"><g class="kol-anim">
    <path d="M-17 -104 C-28 -102 -32 -92 -32 -81 L-31 -67 L-21 -67 L-21 -83 C-21 -90 -20 -94 -16 -96 Z" fill="${C.gold}" ${st(2.4)}/>
    <rect x="-32.5" y="-71" width="12" height="7" rx="3" fill="${C.cream}" ${st(2)}/>
    <circle cx="-26.5" cy="-57.5" r="6.4" fill="${C.skin}" ${st(2.3)}/>
    ${extra}
  </g></g></g>`;
}

function bekirLeg(angle, side) {
  const s = side === 'sol' ? 1 : -1;
  const p = (x) => x * s;
  return `<g class="bekir-bacak-${side}"><g transform="rotate(${angle} ${p(-9)} -58)">
    <path d="M${p(-18)} -60 L${p(-19)} -11 Q${p(-19)} -8 ${p(-16)} -8 L${p(-5)} -8 Q${p(-2)} -8 ${p(-2)} -11 L${p(-1)} -60 Z" fill="${C.bPants}" ${st(2.4)}/>
    <path d="M${p(-21)} -10 C${p(-23)} -2 ${p(-20)} 0 ${p(-13)} 0 L${p(-2)} 0 C${p(0)} 0 ${p(0)} -4 ${p(-2)} -10 Z" fill="${C.wood}" ${st(2)}/>
  </g></g>`;
}

export function bekirTorso() {
  return `
    <rect x="-6" y="-112" width="12" height="16" rx="5" fill="${C.skinD}" ${st(2.3)}/>
    <path d="M-24 -92 C-24 -101 -16 -105 -8 -105 L8 -105 C16 -105 24 -101 24 -92 L22 -61 Q22 -57 18 -57 L-18 -57 Q-22 -57 -22 -61 Z" fill="${C.gold}" ${st(2.5)}/>
    <path d="M14 -103 C21 -100 24 -96 24 -92 L22 -64 L16 -64 C18 -76 18 -90 14 -103Z" fill="${C.goldD}" opacity=".45"/>
    <path d="M-23.4 -86 L23.4 -86 L23 -80 L-23 -80 Z" fill="${C.cream}"/>
    <path d="M-22 -64 L22 -64 L22 -61 Q22 -57 18 -57 L-18 -57 Q-22 -57 -22 -61 Z" fill="${C.goldD}" ${st(2)}/>
    <path d="M0 -104 C-5 -96 -14 -98 -13 -105 Z" fill="${C.cream}" ${st(2)}/>
    <path d="M0 -104 C5 -96 14 -98 13 -105 Z" fill="${C.cream}" ${st(2)}/>
    <path d="${star5(11, -72, 4.6)}" fill="${C.cream}" ${st(1.3)}/>`;
}

export function bekir(o = {}) {
  const {
    x = 0, y = 0, s = 1, flip = false, cls = '', arms = [6, 6], legs = [0, 0],
    head = {}, handL = '', handR = '', headAlt = null, breathe = true, id = false, hat = ''
  } = o;
  const sx = flip ? -s : s;
  return `<g transform="translate(${x} ${y}) scale(${sx} ${s})"><g class="bekir ${cls}" ${id ? 'id="bekir"' : ''}>
    <g class="${breathe ? 'breathe' : ''}">
      ${bekirLeg(legs[0], 'sol')}${bekirLeg(legs[1], 'sag')}
      ${bekirTorso()}
      ${bekirArm(arms[0], handL, 'sol')}
      <g transform="scale(-1 1)">${bekirArm(arms[1], handR, 'sag')}</g>
      <g transform="translate(0 -134)"><g class="head-tilt">
        ${bekirHead({ id, ...head, cls: `${head.cls || ''} ${headAlt ? 'face-a' : ''}` })}
        ${headAlt ? bekirHead({ ...headAlt, cls: `${headAlt.cls || ''} face-b` }) : ''}
        ${hat}
      </g></g>
    </g>
  </g></g>`;
}

/* ------------------------------ BEBEK ---------------------------------- */

export function baby(o = {}) {
  const { x = 0, y = 0, s = 1, rot = 0 } = o;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><g class="bebek" id="bebek">
    <path d="M-44 -6 C-50 -30 -10 -34 18 -26 C44 -20 54 -2 46 12 C38 26 6 30 -20 24 C-38 20 -40 10 -44 -6Z" fill="${C.cream}" ${st(2.6)}/>
    <path d="M-6 -30 C6 -12 8 10 -2 26" fill="none" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
    <path d="M-6 -30 C6 -12 8 10 -2 26" fill="none" stroke="${C.goldD}" stroke-width="1.4" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="M14 -22 C26 -12 30 2 26 14 M30 -14 C38 -4 40 6 36 14" fill="none" stroke="${C.creamD}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${star5(24, 2, 5)}" fill="${C.gold}" ${st(1.2)}/>
    <g class="bebek-bas" transform="translate(-28 -2)">
      <path d="M-20 -6 C-22 -24 2 -30 14 -18 C18 -14 20 -8 19 -4 Z" fill="${C.creamD}" ${st(2.3)}/>
      <circle r="16.5" fill="${C.skin}" ${st(2.4)}/>
      <path d="M-4 -16 C-3 -23 5 -22 3 -17" fill="none" ${st(2)}/>
      <g class="blink"><path d="M-9 -1 Q-6 2 -3 -1 M3 -1 Q6 2 9 -1" fill="none" ${st(2)}/></g>
      <ellipse cx="-10" cy="6" rx="4" ry="2.6" fill="${C.blush}" opacity=".7"/>
      <ellipse cx="10" cy="6" rx="4" ry="2.6" fill="${C.blush}" opacity=".7"/>
      <path d="M-3.4 6.5 Q0 10 3.4 6.5" fill="none" ${st(2)}/>
      <path d="M-21 -8 C-26 4 -22 18 -8 22 L-18 16 Z" fill="${C.cream}" ${st(2)}/>
    </g>
  </g></g>`;
}

/* ----------------------------- BİSİKLET -------------------------------- */

function wheel(cx, cy, r, cls = 'bisiklet-teker') {
  let spokes = '';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 6;
    spokes += `M${f(cx + r * 0.82 * Math.cos(a))} ${f(cy + r * 0.82 * Math.sin(a))} L${f(cx - r * 0.82 * Math.cos(a))} ${f(cy - r * 0.82 * Math.sin(a))} `;
  }
  return `<g class="${cls}" id="bisiklet-teker">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="6"/>
    <circle cx="${cx}" cy="${cy}" r="${r - 2.6}" fill="none" stroke="#5a463a" stroke-width="1.4"/>
    <path d="${spokes}" stroke="${C.goldD}" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="3.4" fill="${C.gold}" ${st(1.4)}/>
  </g>`;
}

/** Bekir bisikletinin üstünde, sağa doğru bakar. (0,0) = tekerlek aksı hizası */
export function bekirOnBike(o = {}) {
  const { face = 'grin', cls = '', faceAlt = null, eyesCls = '' } = o;
  return `<g class="bike-rider ${cls}">
    ${wheel(-36, 0, 23, 'bisiklet-teker teker-arka')}
    ${wheel(38, 0, 23, 'bisiklet-teker teker-on')}
    <!-- arka bacak -->
    ${limb('M-14 -44 L4 -24 L-6 4', C.bPantsD, 11)}
    <!-- kadro -->
    <path d="M-36 0 L-4 4 L-14 -34 Z M-14 -34 L26 -36 L-4 4 M26 -36 L38 0" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-36 0 L-4 4 L-14 -34 Z M-14 -34 L26 -36 L-4 4 M26 -36 L38 0" fill="none" stroke="${C.red}" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M24 -36 L20 -50 M14 -52 L28 -49" fill="none" ${st(4.6)}/>
    <path d="M14 -52 L28 -49" stroke="${C.gold}" stroke-width="2" stroke-linecap="round"/>
    <path d="M-26 -38 Q-14 -44 -4 -38 Q-14 -34 -26 -38Z" fill="${C.woodD}" ${st(2)}/>
    <circle cx="-4" cy="4" r="6" fill="${C.gold}" ${st(2)}/>
    <path d="M-36 -18 Q-36 -26 -28 -26 L-20 -26" fill="none" stroke="${C.gold}" stroke-width="3" stroke-linecap="round"/>
    <!-- gövde -->
    <path d="M-24 -42 C-26 -60 -16 -82 0 -86 C12 -88 18 -80 16 -70 L4 -44 Z" fill="${C.gold}" ${st(2.5)}/>
    <path d="M-23 -58 L10 -66 L8 -60 L-23 -52Z" fill="${C.cream}"/>
    <!-- ön bacak -->
    ${limb('M-12 -42 L14 -26 L4 8', C.bPants, 11)}
    <path d="M-2 4 L14 4 Q16 10 8 11 L-2 11 Z" fill="${C.wood}" ${st(2)}/>
    <!-- kol -->
    ${limb('M4 -80 L20 -64 L20 -50', C.gold, 9)}
    <circle cx="21" cy="-50" r="5.6" fill="${C.skin}" ${st(2.2)}/>
    <!-- baş -->
    <g transform="translate(10 -112) scale(.92)"><g class="head-tilt ${eyesCls}">
      ${bekirHead({ face, cls: faceAlt ? 'face-a' : '' })}
      ${faceAlt ? bekirHead({ face: faceAlt, cls: 'face-b' }) : ''}
    </g></g>
  </g>`;
}

/* --------------------------- Silüet filtreleri -------------------------- */

export function rimFilter(id, { rim = C.gold, body = '#101a30', blur = 6, dilate = 2.5 } = {}) {
  return `<filter id="${id}" x="-40%" y="-30%" width="180%" height="160%" color-interpolation-filters="sRGB">
    <feMorphology in="SourceAlpha" operator="dilate" radius="${dilate}" result="d"/>
    <feFlood flood-color="${rim}"/><feComposite in2="d" operator="in" result="gold"/>
    <feGaussianBlur in="gold" stdDeviation="${blur}" result="glow"/>
    <feFlood flood-color="${body}"/><feComposite in2="SourceAlpha" operator="in" result="sil"/>
    <feMerge><feMergeNode in="glow"/><feMergeNode in="gold"/><feMergeNode in="sil"/></feMerge>
  </filter>`;
}

/** Yüzler görünür kalsın diye: koyulaştır + sıcak kenar ışığı */
export function duskFilter(id, { dx = -2.5 } = {}) {
  return `<filter id="${id}" x="-40%" y="-30%" width="180%" height="160%" color-interpolation-filters="sRGB">
    <feColorMatrix in="SourceGraphic" type="matrix" values=".46 .05 0 0 .03  .03 .42 .04 0 .04  0 .05 .52 0 .1  0 0 0 1 0" result="dark"/>
    <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="dil"/>
    <feOffset in="dil" dx="${dx}" dy="-1.5" result="off"/>
    <feFlood flood-color="${C.gold}"/><feComposite in2="off" operator="in" result="rim"/>
    <feGaussianBlur in="rim" stdDeviation="3.5" result="rimglow"/>
    <feMerge><feMergeNode in="rimglow"/><feMergeNode in="rim"/><feMergeNode in="dark"/></feMerge>
  </filter>`;
}

/** Ortak sahne SVG kabı */
export function svg(n, label, inner, { bg = 'transparent' } = {}) {
  return `<svg class="scene-svg s${n}" viewBox="0 0 800 640" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg" style="--stage-bg:${bg}">${inner}</svg>`;
}

/** Metin paragraflarını sıralı fade-up için sarar */
export const paras = (...ps) => ps.map((p, i) => `<p class="reveal" style="--i:${i + 1}">${p}</p>`).join('');
