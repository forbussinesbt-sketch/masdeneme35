/* Sahne 2 — Taraflı Anlatıcı */
import { C, st, bleed, svg, abi, bekir, sparkle, starShape, star5, paras } from './shared.js';

function frameOrnaments(cx, cy, rx, ry, rich) {
  const curl = (s) => `<g transform="translate(${cx + s * (rx + 6)} ${cy}) scale(${s} 1)">
      <path d="M0 -26 C16 -24 20 -6 8 0 C20 6 16 24 0 26" fill="${C.gold}" ${st(2.2)}/>
      <circle cx="9" cy="0" r="4" fill="${C.goldL}" ${st(1.4)}/></g>`;
  return `
    ${curl(-1)}${curl(1)}
    <g transform="translate(${cx} ${cy + ry + 4})">
      <path d="M-30 -4 C-20 14 -6 16 0 6 C6 16 20 14 30 -4 C14 2 -14 2 -30 -4Z" fill="${C.gold}" ${st(2.2)}/>
      <circle cy="2" r="5" fill="${rich ? C.red : C.goldL}" ${st(1.4)}/>
    </g>
    <g transform="translate(${cx} ${cy - ry - 4})">
      <path d="M-26 6 C-18 -12 -6 -14 0 -4 C6 -14 18 -12 26 6 C12 0 -12 0 -26 6Z" fill="${C.gold}" ${st(2.2)}/>
      ${rich ? `<path d="${star5(0, -4, 8)}" fill="${C.goldL}" ${st(1.4)}/>` : ''}
    </g>`;
}

function crown() {
  return `<g class="s2-crown"><g class="crown-glow-wrap">
    <ellipse cx="0" cy="-30" rx="110" ry="74" fill="url(#s2-crownglow)" class="glow-pulse"/>
    </g>
    <path d="M-70 0 L-80 -62 L-44 -28 L-20 -82 L0 -34 L20 -82 L44 -28 L80 -62 L70 0Z" fill="${C.gold}" ${st(3)}/>
    <path d="M-62 -10 L-70 -50 L-44 -20 M44 -20 L70 -50 L62 -10 M-14 -66 L0 -30 L14 -66" fill="none" stroke="${C.goldL}" stroke-width="3" stroke-linecap="round" opacity=".9"/>
    <path d="M-12 -40 L-4 -22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <rect x="-74" y="-6" width="148" height="22" rx="6" fill="${C.goldD}" ${st(2.6)}/>
    <circle cx="-44" cy="5" r="6" fill="${C.green}" ${st(1.8)}/>
    <circle cx="0" cy="5" r="7.5" fill="${C.red}" ${st(1.8)}/>
    <circle cx="44" cy="5" r="6" fill="#3E6DB5" ${st(1.8)}/>
    <circle cx="-2" cy="2" r="2" fill="#fff" opacity=".8"/>
    <circle cx="-80" cy="-64" r="7" fill="${C.goldL}" ${st(2)}/>
    <circle cx="-20" cy="-84" r="7" fill="${C.goldL}" ${st(2)}/>
    <circle cx="20" cy="-84" r="7" fill="${C.goldL}" ${st(2)}/>
    <circle cx="80" cy="-64" r="7" fill="${C.goldL}" ${st(2)}/>
    ${sparkle(-56, -40, 12, { fill: '#fff', d: 0.3, t: 1.6 })}
    ${sparkle(34, -60, 10, { fill: '#fff', d: 1.1, t: 1.8 })}
  </g>`;
}

function rays(cx, cy, n, len) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, w = 0.09;
    d += `M${cx} ${cy} L${(cx + Math.cos(a - w) * len).toFixed(1)} ${(cy + Math.sin(a - w) * len).toFixed(1)} L${(cx + Math.cos(a + w) * len).toFixed(1)} ${(cy + Math.sin(a + w) * len).toFixed(1)}Z `;
  }
  return d;
}

export default {
  n: 2,
  phase: 'day',
  title: 'Taraflı Anlatıcı',
  bg: '#F6E4C0',

  svg() {
    const BX = 250, BY = 322, BRX = 124, BRY = 156;   // Bekir'in portresi
    const AX = 582, AY = 350, ARX = 94, ARY = 120;    // Abinin portresi

    const dense = [
      [110, 120, 10, 0], [400, 110, 9, 0.5], [96, 250, 8, 1], [412, 236, 9, 1.4],
      [140, 60, 7, 0.7], [362, 52, 8, 1.8], [84, 380, 7, 2.1], [420, 370, 7, 0.2],
      [180, 30, 6, 1.2], [320, 26, 6, 2.4], [60, 170, 6, 1.6], [446, 160, 6, 0.9],
      [118, 470, 6, 2.6], [392, 462, 6, 1.9]
    ].map(([x, y, r, d], i) => i % 3 === 0 ? starShape(x, y, r, { d, t: 2.2 }) : sparkle(x, y, r * 1.7, { d, t: 1.8 })).join('');

    return svg(2, 'Yan yana iki masal portresi: Bekir\'in tablosunun üstünde dev, parlayan bir altın taç ve bir sürü yıldız; abinin tablosunun üstünde küçük ama sevimli tek bir yıldız.', `
      <defs>
        <pattern id="s2-wall" width="56" height="56" patternUnits="userSpaceOnUse">
          <path d="M28 8 C32 18 38 24 48 28 C38 32 32 38 28 48 C24 38 18 32 8 28 C18 24 24 18 28 8Z" fill="${C.gold}" opacity=".22"/>
          <circle cx="0" cy="0" r="2.4" fill="${C.wood}" opacity=".16"/><circle cx="56" cy="56" r="2.4" fill="${C.wood}" opacity=".16"/>
        </pattern>
        <radialGradient id="s2-bekirbg" cx="50%" cy="40%" r="65%">
          <stop offset="0" stop-color="#FFF1C4"/><stop offset=".7" stop-color="#F7CF7A"/><stop offset="1" stop-color="#E2A64B"/>
        </radialGradient>
        <radialGradient id="s2-abibg" cx="50%" cy="40%" r="65%">
          <stop offset="0" stop-color="#EEF0DE"/><stop offset="1" stop-color="#C9D3B9"/>
        </radialGradient>
        <radialGradient id="s2-crownglow">
          <stop offset="0" stop-color="#FFF3C4" stop-opacity=".95"/><stop offset=".5" stop-color="${C.gold}" stop-opacity=".45"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="s2-clipB"><ellipse cx="${BX}" cy="${BY}" rx="${BRX - 10}" ry="${BRY - 10}"/></clipPath>
        <clipPath id="s2-clipA"><ellipse cx="${AX}" cy="${AY}" rx="${ARX - 8}" ry="${ARY - 8}"/></clipPath>
      </defs>

      ${bleed('#F6E4C0')}
      ${bleed('url(#s2-wall)')}
      <g opacity=".5"><path class="spin-slow" d="${rays(BX, BY - 40, 18, 420)}" fill="${C.gold}" opacity=".35"/></g>
      <!-- Lambri -->
      <rect x="-700" y="512" width="2200" height="800" fill="${C.wood}"/>
      <rect x="-700" y="504" width="2200" height="14" fill="${C.woodL}" ${st(2)}/>
      <g fill="none" stroke="${C.woodD}" stroke-width="2.4">
        <rect x="-60" y="538" width="160" height="120" rx="6"/><rect x="130" y="538" width="160" height="120" rx="6"/>
        <rect x="320" y="538" width="160" height="120" rx="6"/><rect x="510" y="538" width="160" height="120" rx="6"/>
        <rect x="700" y="538" width="160" height="120" rx="6"/>
      </g>

      <!-- Bekir'in ihtişamlı portresi -->
      <path d="M${BX} -30 L${BX - 70} ${BY - BRY + 4} M${BX} -30 L${BX + 70} ${BY - BRY + 4}" stroke="${C.woodD}" stroke-width="2.2"/>
      <ellipse cx="${BX}" cy="${BY + 6}" rx="${BRX + 4}" ry="${BRY + 4}" fill="${C.ink}" opacity=".16"/>
      <ellipse cx="${BX}" cy="${BY}" rx="${BRX + 8}" ry="${BRY + 8}" fill="${C.gold}" ${st(3)}/>
      <ellipse cx="${BX}" cy="${BY}" rx="${BRX}" ry="${BRY}" fill="none" stroke="${C.goldD}" stroke-width="6" stroke-dasharray="0 13" stroke-linecap="round"/>
      <ellipse cx="${BX}" cy="${BY}" rx="${BRX - 10}" ry="${BRY - 10}" fill="url(#s2-bekirbg)" ${st(2.6)}/>
      <g clip-path="url(#s2-clipB)">
        ${sparkle(BX - 70, BY - 90, 9, { fill: '#fff', d: 0.4 })}${sparkle(BX + 74, BY - 60, 8, { fill: '#fff', d: 1.2 })}
        ${bekir({ x: BX, y: BY + 252, s: 2.05, arms: [4, 4], head: { eyes: ['happy', 'happy'], mouth: 'grin', brows: 'up' } })}
      </g>
      ${frameOrnaments(BX, BY, BRX, BRY, true)}
      <g transform="translate(${BX} ${BY - BRY - 20})">${crown()}</g>
      ${dense}
      <g transform="translate(${BX} 530) rotate(-1)">
        <rect x="-70" y="-19" width="140" height="38" rx="8" fill="${C.gold}" ${st(2.6)}/>
        <rect x="-62" y="-12" width="124" height="24" rx="5" fill="none" stroke="${C.goldD}" stroke-width="1.6"/>
        <text y="9" text-anchor="middle" class="title-font" font-weight="800" font-size="24" letter-spacing="3" fill="${C.ink}">BEKİR</text>
      </g>

      <!-- Abinin mütevazı portresi -->
      <path d="M${AX} 36 L${AX - 50} ${AY - ARY + 2} M${AX} 36 L${AX + 50} ${AY - ARY + 2}" stroke="${C.woodD}" stroke-width="2"/>
      <circle cx="${AX}" cy="36" r="4" fill="${C.woodD}"/>
      <ellipse cx="${AX}" cy="${AY + 5}" rx="${ARX + 2}" ry="${ARY + 2}" fill="${C.ink}" opacity=".14"/>
      <ellipse cx="${AX}" cy="${AY}" rx="${ARX}" ry="${ARY}" fill="${C.goldD}" ${st(2.6)}/>
      <ellipse cx="${AX}" cy="${AY}" rx="${ARX - 8}" ry="${ARY - 8}" fill="url(#s2-abibg)" ${st(2.4)}/>
      <g clip-path="url(#s2-clipA)">
        ${abi({ x: AX, y: AY + 252, s: 1.5, arms: [4, 4], head: { face: 'smile', look: -2.6, extra: `<path class="s2-sweat" d="M31 -16 q-6 9 0 11 q6 -2 0 -11z" fill="#BFE3F2" ${st(1.6)}/>` } })}
      </g>
      <g class="s2-abistar" transform="translate(${AX} ${AY - ARY - 22})">
        <path class="pulse" d="${star5(0, 0, 17)}" fill="${C.gold}" ${st(2)}/>
        <circle cx="-4" cy="-3" r="1.6" fill="${C.ink}"/><circle cx="4" cy="-3" r="1.6" fill="${C.ink}"/>
        <path d="M-3 3 Q0 5.5 3 3" fill="none" ${st(1.4)}/>
      </g>
      <g transform="translate(${AX} 500)">
        <rect x="-48" y="-14" width="96" height="28" rx="6" fill="${C.goldD}" ${st(2.2)}/>
        <text y="7" text-anchor="middle" class="title-font" font-weight="700" font-size="17" letter-spacing="2" fill="${C.ink}">KADİR</text>
      </g>
      <g transform="translate(720 260) rotate(8)"><g class="s2-note">
        <text class="hand" text-anchor="middle" font-size="27" font-weight="700" fill="${C.red}">o da</text>
        <text class="hand" y="26" text-anchor="middle" font-size="27" font-weight="700" fill="${C.red}">yakışıklı!</text>
        <path d="M-30 40 C-44 62 -60 70 -76 68 M-76 68 l10 -9 M-76 68 l12 5" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-linecap="round"/>
      </g></g>
    `);
  },

  text() {
    return paras(
      'Bir varmış, bir yokmuş… Diyarların birinde bir çocuk doğmuş. Bu çocuk dünyanın en şanslı çocuğuymuş; çok yakışıklı, çok zeki, annesinin ve babasının en sevdiği oğlu oymuş. Adı elbette Bekir’miş.',
      'Fakat şanslı olduğu bir konu daha varsa, o da dünyanın en iyi abisine sahip olmakmış. Abisi onun kadar yakışıklı değilmiş belki, fakat o da yakışıklıymış. Belki onun kadar zeki değilmiş, ama o da zekiymiş. Annesi ve babası belki onun kadar olmasa da abisini de çok severmiş. Hikâyeyi tam tersi anlatanlar da var ama siz benimkini dinleyin; <span class="strike">tabii ki annem en çok beni seviyor</span>… <span class="handnote">Pardon, ehem ehem! Dilim sürçtü, şey yani, çocuğu severmiş.</span>'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  /* Üstü çizme efekti: sahne açıldıktan ≥1.2 sn sonra, cümle görünür olduğunda */
  mount(page, ctx) {
    const target = page.querySelector('.strike');
    const pane = page.querySelector('.text-pane');
    const openedAt = performance.now();
    let timer = 0;
    const fire = () => target.classList.add('struck');
    if (ctx.reduced) { fire(); return; }
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const wait = Math.max(0, 1200 - (performance.now() - openedAt));
      timer = setTimeout(fire, wait);
    }, { root: pane, threshold: 0.6 });
    // metin fade-up ile gelirken ölçüm sapmasın diye bir an bekle
    const t0 = setTimeout(() => io.observe(target), 300);
    return () => { io.disconnect(); clearTimeout(timer); clearTimeout(t0); };
  }
};
