/* Sahne 4 — İlk Karşılaşma (imza sahne) */
import { C, st, bleed, svg, abiHead, baby, limb, sparkle, starField, star5, paras } from './shared.js';

const TONGUE = 284; // dilin yere kadar uzunluğu

function room() {
  let planks = '';
  for (let x = -290; x < 1100; x += 58) planks += `M${x} 60 V500 `;
  return `
    ${bleed('#C8975E')}
    <path d="${planks}" stroke="#A97A45" stroke-width="3"/>
    <path d="M-250 60 V500 M98 60 V500 M330 60 V500 M736 60 V500" stroke="#B6854F" stroke-width="7" opacity=".35"/>
    <ellipse cx="270" cy="150" rx="5" ry="8" fill="#A06E3B" ${st(1.4, '#8A5A2E')}/>
    <ellipse cx="470" cy="420" rx="4" ry="7" fill="#A06E3B" ${st(1.4, '#8A5A2E')}/>
    <!-- Ahşap kirişler -->
    <rect x="-700" y="-600" width="2200" height="626" fill="#4F3017"/>
    <rect x="-700" y="18" width="2200" height="48" fill="${C.woodD}" ${st(2.6)}/>
    <path d="M-700 30 H1500" stroke="#7E5128" stroke-width="3"/>
    <rect x="22" y="60" width="34" height="450" fill="${C.woodD}" ${st(2.4)}/>
    <rect x="744" y="60" width="34" height="450" fill="${C.woodD}" ${st(2.4)}/>
    <path d="M56 136 L130 64 M744 136 L670 64" stroke="${C.ink}" stroke-width="15" stroke-linecap="round"/>
    <path d="M56 136 L130 64 M744 136 L670 64" stroke="${C.woodD}" stroke-width="10" stroke-linecap="round"/>
    ${[100, 260, 420, 580].map((x) => `<circle cx="${x}" cy="42" r="4" fill="#4F3017"/>`).join('')}
    <!-- Zemin -->
    <rect x="-700" y="500" width="2200" height="800" fill="#9C6A3A"/>
    <rect x="-700" y="494" width="2200" height="14" fill="${C.woodD}" ${st(2.2)}/>
    <path d="M-700 540 H1500 M-700 590 H1500 M-700 646 H1500 M120 508 V540 M520 508 V540 M300 540 V590 M680 540 V590 M60 590 V646 M450 590 V646" stroke="#7F5329" stroke-width="2.6"/>`;
}

function windowArch() {
  return `
    <g>
      <path d="M520 336 V210 C520 150 562 112 612 112 C662 112 704 150 704 210 V336Z" fill="${C.woodD}" ${st(2.6)}/>
      <path d="M532 326 V212 C532 160 568 126 612 126 C656 126 692 160 692 212 V326Z" fill="url(#s4-night)" ${st(2)}/>
      ${starField(14, [540, 140, 686, 320], 44, { color: '#FFF4D9', rmin: 1.4, rmax: 2.6, kind: 'mix' })}
      <g class="glow-pulse"><circle cx="652" cy="176" r="34" fill="${C.goldL}" opacity=".18"/></g>
      <path d="M640 154 a24 24 0 1 0 28 32 a19 19 0 1 1 -28 -32Z" fill="${C.goldL}" ${st(2)}/>
      <path d="M612 126 V326 M532 236 H692" stroke="${C.woodD}" stroke-width="7"/>
      <path d="M612 126 V326 M532 236 H692" stroke="${C.ink}" stroke-width="1.4" opacity=".5"/>
      <rect x="508" y="330" width="208" height="16" rx="4" fill="${C.woodL}" ${st(2.4)}/>
      <!-- perdeler -->
      <path d="M498 104 C512 180 500 260 520 340 L540 340 C526 250 536 170 530 104Z" fill="${C.green}" ${st(2.2)}/>
      <path d="M726 104 C712 180 724 260 704 340 L684 340 C698 250 688 170 694 104Z" fill="${C.green}" ${st(2.2)}/>
      <path d="M512 130 C518 200 512 270 528 336 M712 130 C706 200 712 270 696 336" fill="none" stroke="${C.greenL}" stroke-width="2"/>
      <rect x="486" y="96" width="252" height="12" rx="6" fill="${C.woodL}" ${st(2)}/>
    </g>`;
}

function rockingChair() {
  return `
    <g class="rock">
      <path d="M50 544 Q150 566 252 528" fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"/>
      <path d="M50 544 Q150 566 252 528" fill="none" stroke="${C.woodL}" stroke-width="6" stroke-linecap="round"/>
      <path d="M96 452 L90 544 M210 452 L214 534 M150 456 L152 552" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
      <path d="M96 452 L90 544 M210 452 L214 534 M150 456 L152 552" stroke="${C.wood}" stroke-width="5" stroke-linecap="round"/>
      <path d="M98 452 L86 284 M206 452 L200 290" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>
      <path d="M98 452 L86 284 M206 452 L200 290" stroke="${C.wood}" stroke-width="6" stroke-linecap="round"/>
      <path d="M84 290 Q144 266 202 296 M90 340 Q146 326 202 344 M94 390 Q148 380 204 394" fill="none" stroke="${C.ink}" stroke-width="8" stroke-linecap="round"/>
      <path d="M84 290 Q144 266 202 296 M90 340 Q146 326 202 344 M94 390 Q148 380 204 394" fill="none" stroke="${C.woodL}" stroke-width="4" stroke-linecap="round"/>
      <rect x="84" y="438" width="136" height="20" rx="8" fill="${C.wood}" ${st(2.4)}/>
      <path d="M92 438 C96 418 210 418 214 438Z" fill="${C.green}" ${st(2.2)}/>
      <path d="M100 432 C130 426 180 426 206 432" fill="none" stroke="${C.gold}" stroke-width="1.6" stroke-dasharray="2 4"/>
      <path d="M78 400 Q72 410 96 414 M226 400 Q234 410 210 414" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>
      <rect x="96" y="320" width="100" height="54" rx="14" fill="#E9D3A6" ${st(2)} transform="rotate(-4 146 347)"/>
      <path d="${star5(146, 347, 9)}" fill="${C.gold}" ${st(1.2)}/>
    </g>`;
}

function lamp() {
  return `
    <g class="s4-lamplight flicker"><circle cx="660" cy="372" r="210" fill="url(#s4-lampglow)"/></g>
    <!-- tabure -->
    <ellipse cx="660" cy="546" rx="58" ry="8" fill="${C.ink}" opacity=".2"/>
    <path d="M622 448 L610 544 M698 448 L710 544 M650 452 L646 546 M672 452 L676 546" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    <path d="M622 448 L610 544 M698 448 L710 544 M650 452 L646 546 M672 452 L676 546" stroke="${C.wood}" stroke-width="5" stroke-linecap="round"/>
    <path d="M616 500 H704" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M616 500 H704" stroke="${C.wood}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="660" cy="446" rx="58" ry="13" fill="${C.woodL}" ${st(2.4)}/>
    <!-- gaz lambası -->
    <ellipse cx="660" cy="440" rx="30" ry="7" fill="${C.goldD}" ${st(2.2)}/>
    <path d="M636 438 C632 418 640 404 660 402 C680 404 688 418 684 438Z" fill="${C.gold}" ${st(2.4)}/>
    <path d="M644 420 C646 412 652 408 658 408" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <rect x="648" y="392" width="24" height="12" rx="3" fill="${C.goldD}" ${st(2)}/>
    <path d="M688 420 C708 420 708 440 686 438" fill="none" ${st(3)}/>
    <path d="M648 392 C628 372 630 330 652 318 L668 318 C690 330 692 372 672 392Z" fill="#FFF3C8" fill-opacity=".72" ${st(2.2)}/>
    <g class="s4-flame"><path d="M660 386 C648 374 652 356 660 340 C668 356 672 374 660 386Z" fill="${C.gold}" ${st(1.6)}/>
      <path d="M660 382 C655 375 656 366 660 358 C664 366 665 375 660 382Z" fill="#fff"/></g>
    <rect x="650" y="308" width="20" height="12" rx="3" fill="${C.goldD}" ${st(2)}/>
    <path d="M646 314 C640 290 680 290 674 314" fill="none" ${st(2.6)}/>
    <path d="M652 324 C646 340 646 366 654 384" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
}

function seatedAbi() {
  return `
    <g class="s4-abi" id="abi">
      <!-- bağdaş -->
      <ellipse cx="390" cy="540" rx="118" ry="14" fill="${C.ink}" opacity=".22"/>
      <path d="M292 502 C278 466 330 450 370 460 L410 460 C450 450 502 466 488 502 C482 532 438 540 390 536 C342 540 298 532 292 502Z" fill="${C.pants}" ${st(2.6)}/>
      <path d="M308 502 C346 520 410 520 470 494 M352 474 C374 466 400 468 416 480" fill="none" stroke="#653B1C" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M446 504 C446 494 470 494 480 500 C490 506 486 518 474 520 L452 520 C444 518 444 510 446 504Z" fill="${C.ink}" ${st(2)}/>
      <path d="M334 506 C334 496 310 496 300 502 C290 508 294 520 306 522 L328 522 C336 520 336 512 334 506Z" fill="${C.ink}" ${st(2)}/>

      <g class="breathe">
        <rect x="382" y="296" width="16" height="34" rx="6" fill="${C.skinD}" ${st(2.4)}/>
        <path d="M340 352 C338 336 356 326 374 326 L406 326 C424 326 442 336 440 352 L446 452 C446 466 434 472 424 472 L356 472 C346 472 334 466 334 452Z" fill="${C.green}" ${st(2.6)}/>
        <path d="M334 456 L446 456 L446 458 C446 468 434 472 424 472 L356 472 C346 472 334 468 334 458Z" fill="${C.greenD}" ${st(2.2)}/>
        <path d="M390 342 V452" stroke="${C.greenD}" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="390" cy="362" r="3.2" fill="${C.gold}" ${st(1.3)}/>
        <path d="M378 326 L390 342 L402 326 L397 322 L390 332 L383 322Z" fill="${C.cream}" ${st(2.2)}/>
        <!-- alttan tutan kol -->
        ${limb('M432 342 C458 366 470 402 462 428 C456 444 432 448 414 440', C.green, 22)}
        <circle cx="412" cy="438" r="9" fill="${C.skin}" ${st(2.3)}/>
      </g>

      ${baby({ x: 456, y: 400, rot: -14, s: 1.02 })}

      <g class="breathe">
        <!-- üstten saran kol -->
        ${limb('M348 344 C330 386 346 424 384 426 C420 428 452 414 474 396', C.green, 22)}
        <path d="M466 390 L478 404" stroke="${C.greenD}" stroke-width="12" stroke-linecap="round"/>
        <circle cx="482" cy="390" r="9.4" fill="${C.skin}" ${st(2.3)}/>
      </g>

      <!-- baş: önce sakin, sonra hayran -->
      <g transform="translate(390 268) scale(1.22)"><g class="s4-head">
        ${abiHead({ face: 'smile', look: 2, cls: 's4-calm' })}
        ${abiHead({ face: 'wow', mouth: 'wow', cls: 's4-amazed', id: true })}
      </g></g>
      <g class="s4-heart-eyes">
        ${sparkle(352, 254, 9, { fill: '#fff', d: 0.2, t: 1.4, stroke: st(1.2) })}
        ${sparkle(428, 252, 8, { fill: '#fff', d: 0.7, t: 1.4, stroke: st(1.2) })}
      </g>

      <!-- DİL: ağızdan yere kadar BOING -->
      <g transform="translate(390 292)" id="abi-dil">
        <g class="s4-tongue">
          <rect x="-10" y="0" width="20" height="${TONGUE}" fill="${C.tongue}"/>
          <path d="M-10 0 V${TONGUE} M10 0 V${TONGUE}" ${st(2.4)}/>
          <path d="M0 8 V${TONGUE - 6}" stroke="${C.tongueD}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
          <path d="M-5 30 V${TONGUE - 40}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".35"/>
        </g>
        <g class="s4-tip">
          <path d="M-11 ${TONGUE - 14} C-16 ${TONGUE + 18} 16 ${TONGUE + 18} 11 ${TONGUE - 14}Z" fill="${C.tongue}" ${st(2.4)}/>
          <path d="M0 ${TONGUE - 10} V${TONGUE + 4}" stroke="${C.tongueD}" stroke-width="2" stroke-linecap="round"/>
        </g>
      </g>
    </g>`;
}

export default {
  n: 4,
  phase: 'day',
  title: 'İlk Karşılaşma',
  bg: '#C8975E',
  tappable: true,
  replay: 'dokun, tekrar!',

  svg() {
    return svg(4, 'Ahşap kirişli sıcak bir oda: hilal ve yıldızlı kemerli pencere, taburede parlayan gaz lambası ve sallanan sandalye. Yeşil kazaklı abi bağdaş kurmuş, kucağında gülümseyen kundaklı bebek. Abinin gözleri hayranlıkla büyüyor, ağzı açılıyor ve pembe dili yere kadar uzayıp BOING diye çarpıyor.', `
      <defs>
        <linearGradient id="s4-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2A4170"/><stop offset="1" stop-color="#1A2B4C"/>
        </linearGradient>
        <radialGradient id="s4-lampglow">
          <stop offset="0" stop-color="#FFE7A0" stop-opacity=".85"/><stop offset=".35" stop-color="${C.gold}" stop-opacity=".35"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="s4-vignette" cx="55%" cy="55%" r="75%">
          <stop offset=".6" stop-color="#3A2618" stop-opacity="0"/><stop offset="1" stop-color="#3A2618" stop-opacity=".35"/>
        </radialGradient>
      </defs>
      ${room()}
      ${windowArch()}
      <!-- kilim -->
      <ellipse cx="400" cy="578" rx="290" ry="54" fill="${C.green}" ${st(2.6)}/>
      <ellipse cx="400" cy="578" rx="270" ry="44" fill="none" stroke="${C.gold}" stroke-width="3" stroke-dasharray="10 6"/>
      <ellipse cx="400" cy="578" rx="236" ry="32" fill="none" stroke="${C.greenL}" stroke-width="2"/>
      ${rockingChair()}
      ${lamp()}
      ${[[560, 250, 0], [600, 300, 1.4], [700, 280, 2.2], [540, 420, 3], [740, 380, 0.8]].map(([x, y, d]) =>
        `<circle class="float" style="--d:${d}s;--t:6s" cx="${x}" cy="${y}" r="2" fill="#FFF1C4" opacity=".8"/>`).join('')}
      ${seatedAbi()}

      <!-- çarpma anı -->
      <g class="s4-impact">
        <path d="M352 586 l-26 -6 M356 600 l-24 8 M428 586 l26 -6 M424 600 l24 8 M390 610 v18" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>
        <circle cx="344" cy="598" r="9" fill="#E9D3A6" ${st(1.6)}/><circle cx="438" cy="600" r="8" fill="#E9D3A6" ${st(1.6)}/>
      </g>
      <g transform="translate(250 560) rotate(-10)"><g class="s4-boing">
        <text class="hand" text-anchor="middle" font-size="52" font-weight="700" fill="${C.gold}" stroke="${C.ink}" stroke-width="6" paint-order="stroke" stroke-linejoin="round">BOING!</text>
      </g></g>
      <g class="s4-giggle">
        <text x="520" y="350" class="hand" font-size="26" font-weight="700" fill="${C.red}">hi hi!</text>
        <path d="M506 336 c-4 -8 6 -12 8 -4 c2 -8 12 -4 8 4 l-8 8z" fill="${C.rose}" ${st(1.4)}/>
      </g>
      ${bleed('url(#s4-vignette)', 'pointer-events="none"')}
    `);
  },

  text() {
    return paras(
      'Bebek doğunca abisinin kucağına vermişler. Abisi bu kadar yakışıklı bir bebeği görünce şaşkınlıktan ağzı açık kalmış; dili bile sarkmış, ta yere çarpmış.'
    ).replace('<p class="reveal"', '<p class="reveal lead"');
  },

  animate(stage, ctx) {
    ctx.audio.boing(ctx.reduced ? 0.2 : 1.75);
  }
};
