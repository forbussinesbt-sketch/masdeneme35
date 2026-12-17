/* Sahne 6 — Işık Hızıyla Yarış (görsel–metin komedisi)
   Metin "ışık hızına geçti" derken resim gerçeği gösterir: Bekir yolun
   yarısındaki tabeladan sinsice U dönüşü yapar. */
import { C, st, bleed, svg, abi, bekirOnBike, bubble, sparkle, star5, paras } from './shared.js';

function cloud(x, y, s, d) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="drift" style="--d:${d}s">
    <path d="M-50 14 C-66 14 -66 -6 -50 -8 C-50 -26 -26 -32 -16 -18 C-10 -34 18 -34 22 -16 C34 -26 54 -16 48 0 C62 2 60 14 48 14Z" fill="#fff" ${st(2.2)}/>
  </g></g>`;
}

export default {
  n: 6,
  phase: 'day',
  title: 'Işık Hızıyla Yarış',
  bg: '#FCEBC6',
  replay: 'baştan izle',

  svg() {
    let sunRays = '';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      sunRays += `M${(Math.cos(a) * 52).toFixed(1)} ${(Math.sin(a) * 52).toFixed(1)} L${(Math.cos(a) * 70).toFixed(1)} ${(Math.sin(a) * 70).toFixed(1)} `;
    }
    const speedLines = `
      <g class="s6-speed">
        <path d="M-70 -84 H-150 M-64 -60 H-180 M-60 -34 H-140 M-66 -10 H-200 M-70 14 H-130" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
        <path d="M-70 -84 H-150 M-64 -60 H-180 M-60 -34 H-140 M-66 -10 H-200 M-70 14 H-130" stroke="${C.ink}" stroke-width="1.2" stroke-linecap="round" opacity=".5"/>
        ${sparkle(-110, -110, 12, { fill: C.gold, t: 0.8, stroke: st(1.2) })}
        ${sparkle(-170, -30, 10, { fill: C.goldL, t: 0.7, d: 0.2, stroke: st(1.2) })}
        <g transform="translate(-140 -140)"><path class="twinkle" style="--t:.6s" d="${star5(0, 0, 9)}" fill="${C.gold}" ${st(1.4)}/></g>
        <g transform="translate(-210 20)"><path class="twinkle" style="--t:.7s;--d:.3s" d="${star5(0, 0, 8)}" fill="${C.gold}" ${st(1.4)}/></g>
      </g>`;

    return svg(6, 'Uzun bir köy yolu. Ortada YOLUN YARISI tabelası, en sağda örümcek ağı bağlamış GERÇEK DÖNÜŞ bayrağı. Bekir bisikletiyle orta tabelaya gelip etrafı kolaçan ediyor, gerçek dönüşe hiç gitmeden U dönüşü yapıyor, sahte altın yıldızlar ve hız çizgileri saçarak bitişe dönüyor. Abi ellerini havaya açıp ??! diye şaşırıyor.', `
      <defs>
        <linearGradient id="s6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFF6DE"/><stop offset=".6" stop-color="#FDE7B8"/><stop offset="1" stop-color="#F8D592"/>
        </linearGradient>
        <pattern id="s6-check" width="14" height="14" patternUnits="userSpaceOnUse">
          <rect width="14" height="14" fill="#fff"/><rect width="7" height="7" fill="${C.ink}"/><rect x="7" y="7" width="7" height="7" fill="${C.ink}"/>
        </pattern>
      </defs>
      ${bleed('url(#s6-sky)')}
      <g transform="translate(676 110)">
        <path class="spin-slow" d="${sunRays}" stroke="${C.gold}" stroke-width="5" stroke-linecap="round"/>
        <circle r="42" fill="${C.gold}" ${st(2.6)}/>
        <path d="M-14 -4 q4 -5 8 0 M6 -4 q4 -5 8 0 M-10 10 Q0 18 10 10" fill="none" ${st(2.2)}/>
      </g>
      ${cloud(170, 120, 1, 0)}${cloud(470, 80, 0.8, -12)}
      <!-- tepeler -->
      <path d="M-700 400 C-300 340 0 300 200 330 C380 356 520 290 700 300 C900 312 1200 360 1500 380 V700 H-700Z" fill="#BFD08F" ${st(2.4)}/>
      <path d="M-700 440 C-200 400 120 380 320 404 C520 428 700 380 1500 410 V700 H-700Z" fill="#A5BD75" ${st(2.2)}/>
      <g transform="translate(300 376)"><rect x="-3" y="0" width="6" height="22" fill="${C.woodD}"/><circle cy="-6" r="18" fill="${C.greenL}" ${st(2)}/></g>
      <g transform="translate(600 352)"><rect x="-3" y="0" width="6" height="22" fill="${C.woodD}"/><circle cy="-8" r="22" fill="${C.greenL}" ${st(2)}/></g>

      <!-- BAŞLA / BİTİŞ -->
      <path d="M52 470 V298 M128 470 V298" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M52 470 V298 M128 470 V298" stroke="${C.woodL}" stroke-width="4" stroke-linecap="round"/>
      <rect x="44" y="300" width="92" height="34" fill="url(#s6-check)" ${st(2.4)}/>
      <g transform="translate(90 280)">
        <rect x="-58" y="-18" width="116" height="30" rx="6" fill="${C.cream}" ${st(2.2)}/>
        <text y="3" text-anchor="middle" class="title-font" font-weight="800" font-size="14" letter-spacing="1" fill="${C.ink}">BAŞLA / BİTİŞ</text>
      </g>

      <!-- YOLUN YARISI tabelası -->
      <path d="M430 478 V350" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M430 478 V350" stroke="${C.wood}" stroke-width="6" stroke-linecap="round"/>
      <g transform="translate(430 352) rotate(-3)">
        <path d="M-82 -22 H70 L86 0 L70 22 H-82Z" fill="${C.woodL}" ${st(2.6)}/>
        <path d="M-74 -14 H66 M-74 14 H66" stroke="${C.wood}" stroke-width="1.6" opacity=".6"/>
        <text x="-4" y="7" text-anchor="middle" class="title-font" font-weight="800" font-size="19" letter-spacing="1" fill="${C.cream}" stroke="${C.ink}" stroke-width="3" paint-order="stroke">YOLUN YARISI</text>
      </g>

      <!-- GERÇEK DÖNÜŞ bayrağı + örümcek ağı -->
      <path d="M742 476 V240" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <path d="M742 476 V240" stroke="#D8D2C4" stroke-width="3.4" stroke-linecap="round"/>
      <circle cx="742" cy="236" r="6" fill="${C.gold}" ${st(1.8)}/>
      <g class="sway-slow"><path d="M742 246 C710 240 690 256 662 248 L668 288 C694 296 714 282 742 290Z" fill="${C.red}" ${st(2.4)}/></g>
      <text x="704" y="266" text-anchor="middle" class="title-font" font-weight="800" font-size="11" fill="${C.cream}">GERÇEK</text>
      <text x="704" y="281" text-anchor="middle" class="title-font" font-weight="800" font-size="11" fill="${C.cream}">DÖNÜŞ</text>
      <g fill="none" stroke="#8B8378" stroke-width="1.1" opacity=".9">
        <path d="M742 300 L712 330 M742 300 L742 344 M742 300 L766 326 M742 300 L718 304"/>
        <path d="M730 312 Q742 316 752 310 M722 322 Q740 328 758 318 M716 330 Q740 338 762 326"/>
      </g>
      <circle cx="736" cy="322" r="3" fill="${C.ink}"/>
      <text x="704" y="372" text-anchor="middle" class="hand" font-size="20" font-weight="700" fill="${C.wood}" transform="rotate(-4 704 372)">kimse uğramadı…</text>

      <!-- yol -->
      <rect x="-700" y="470" width="2200" height="92" fill="#E6C690" ${st(2.6)}/>
      <path d="M-700 516 H1500" stroke="#FFF4D9" stroke-width="5" stroke-dasharray="26 20"/>
      <rect x="82" y="470" width="20" height="92" fill="url(#s6-check)" ${st(2)}/>
      <rect x="-700" y="562" width="2200" height="700" fill="#93B066"/>
      <path d="M30 590 q6 -12 12 0 M540 600 q6 -12 12 0 M640 584 q5 -10 10 0 M330 612 q6 -12 12 0" fill="none" stroke="${C.green}" stroke-width="2.4" stroke-linecap="round"/>

      <!-- Bekir ve bisikleti -->
      <g transform="translate(0 512)"><g class="s6-ride">
        <g class="s6-hop"><g class="s6-flip">
          ${speedLines}
          ${bekirOnBike({ face: 'muzip', faceAlt: 'grin' })}
        </g></g>
        <g class="s6-dust"><circle cx="-40" cy="18" r="10" fill="#F4E3C0" ${st(1.4)}/><circle cx="-58" cy="12" r="7" fill="#F4E3C0" ${st(1.4)}/></g>
      </g></g>
      <g class="s6-think">${bubble(568, 250, 196, 50, 'kimse bakmıyor…', { tail: 'bl', size: 25 })}</g>
      <g class="s6-label"><text x="300" y="250" text-anchor="middle" class="hand" font-size="30" font-weight="700" fill="${C.goldD}" stroke="${C.cream}" stroke-width="4" paint-order="stroke">"ışık hızı" ✨</text></g>

      <!-- Abi -->
      <ellipse cx="256" cy="600" rx="42" ry="7" fill="${C.ink}" opacity=".18"/>
      ${abi({ x: 256, y: 598, s: 0.94, arms: [8, 8], cls: 's6-abi', head: { face: 'smile', look: 2 }, headAlt: { face: 'shock', brows: 'up' }, id: true })}
      <g class="s6-huh">${bubble(312, 312, 110, 58, '??!', { tail: 'bl', size: 44, color: C.red })}</g>
    `);
  },

  text() {
    return paras(
      'Mesela bisiklet yarışı yaparlarmış; çocuk hızını aldıktan sonra yolun yarısında ışık hızına geçer, dönüşte de bitiş çizgisinde durabilmek için yolun yarısında yavaşlarmış. Abisi bunu kıskanır, "Yolun yarısından döndün!" dermiş. Çocuk ışık hızını geçtiği için yolun kalan yarısını gittiğini abisi göremezmiş ama kıskandığından bir türlü kabul etmezmiş.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  animate(stage, ctx) {
    if (ctx.reduced) return;
    // 10 sn'lik döngüde dönüş anında vınnn sesi
    const fire = () => ctx.audio.whoosh(0, false);
    let t = setTimeout(function tick() { fire(); t = setTimeout(tick, 10000); }, 4600);
    return () => clearTimeout(t);
  }
};
