// Cảnh chính: quả cầu tuyết có Thánh Gia, hai bên là cây thông, quà và nhạc cụ trong nhà.
const N = 'data-n="1"';
const pine = (x, y, s, a = '#12855a') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-7 0h14v22h-14z" fill="#8a4524"/><path d="M0-150C14-112 34-92 52-84 40-78 34-78 28-78 46-50 64-38 84-30 68-22 56-22 46-22 60-8 78 0 96 4 40 20-40 20-96 4-78 0-60-8-46-22-56-22-68-22-84-30-64-38-46-50-28-78-34-78-40-78-52-84-34-92-14-112 0-150z" fill="${a}"/></g>`;
const star = (x, y, r, c = '#ffd95c', n = 7, k = .42, rot = 0) => { let d = ''; for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / n, q = i % 2 ? r * k : r; d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); } return `<path d="${d}z" fill="${c}"/>`; };
const put = (body, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)">${body}</g>`;
const gift = (x, y, w, h, r, a, b) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="10" fill="${a}"/><path d="M${-w * .12} ${-h}V0M${-w / 2} ${-h * .62}H${w / 2}" stroke="${b}" stroke-width="9"/><path d="M${-w * .12} ${-h}c-30-44-62-22-44-4 10 8 30 6 44 4 14 2 34 4 44-4 18-18-14-40-44 4z" fill="none" stroke="${b}" stroke-width="8" stroke-linejoin="round"/></g>`;

const MARY = `<g><circle cx="344" cy="462" r="45" fill="#ffe9a0" ${N}/><circle cx="344" cy="462" r="45" fill="none" stroke="#ffb52e" stroke-width="5"/>
<path d="M288 642C274 592 276 524 302 484 298 446 316 422 346 424 376 426 390 448 384 478 382 508 398 540 408 580 414 606 410 642 410 642z" fill="#3a63cf" data-l="#8fb6ff" data-d="#1c2f86"/>
<path d="M350 506C368 520 386 556 390 592 392 616 390 642 390 642H344C356 600 356 548 338 514z" fill="#ffd3dc" data-d="#e57f9c"/>
<path d="M330 470C328 444 340 432 356 432 374 432 380 448 378 470 376 492 368 506 354 506 340 506 331 492 330 470z" fill="#fffaf2" ${N}/>
<path d="M336 470C334 448 344 438 356 438 370 438 375 452 374 470 372 488 366 500 356 500 344 500 337 488 336 470z" fill="#f8cba6" ${N}/>
<path d="M335 474C332 446 344 437 357 437 370 437 376 450 374 466 370 458 366 452 360 446 354 456 344 462 335 474z" fill="#6b2f1a" ${N}/>
<path d="M344 473q5 4 9 0M362 473q4 4 8 0" stroke="#5b2418" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M354 488q4 3 8 0" stroke="#d0505a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M342 482h5M367 481h4" stroke="#f39a8a" stroke-width="4" stroke-linecap="round" opacity=".7"/>
<path d="M344 556c18-10 34-20 44-32 6-4 10 2 8 8-8 20-24 36-44 46z" fill="#5c86e6"/><path d="M384 526c4-12 10-20 14-22 5 0 4 8 2 16-2 8-6 14-10 16z" fill="#f8cba6" ${N}/></g>`;
const JOSEPH = `<g><circle cx="470" cy="418" r="45" fill="#ffe9a0" ${N}/><circle cx="470" cy="418" r="45" fill="none" stroke="#ffb52e" stroke-width="5"/>
<path d="M536 642 530 392c-1-22-26-22-26-4" stroke="#8a4524" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M418 642C410 570 420 494 446 462 458 450 484 450 494 462 518 500 526 580 524 642z" fill="#c4672a" data-l="#ffb562" data-d="#7a2f1c"/>
<path d="M494 462C518 500 526 580 524 642H474C486 590 484 520 462 466 472 456 486 454 494 462z" fill="#0d7350"/>
<path d="M446 420c0-26 12-36 25-36s25 10 25 34c0 26-11 40-25 40s-25-14-25-38z" fill="#e8ac7c" ${N}/>
<path d="M443 420c-4-34 14-46 30-46 18 0 30 14 27 44-6-4-8-14-10-20-12 4-30 2-38-4-4 8-4 18-9 26z" fill="#6b2f1a"/>
<path d="M446 428c4 8 10 8 16 6 6-3 12-3 18 0 6 2 12 0 16-8 1 26-8 46-25 46s-26-20-25-44z" fill="#6b2f1a"/>
<path d="M454 418q4 3 8 0M473 418q4 3 8 0" stroke="#33120d" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M464 441q5 3 10 0" stroke="#f6c49c" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M430 540c24 4 52 0 84-14 8-2 10 8 4 14-26 18-60 24-86 18z" fill="#d97f35"/><path d="M516 524c8-6 20-8 24-2 3 8-6 16-18 18z" fill="#e8ac7c" ${N}/></g>`;
const BABY = `<g><path d="M340 588H462L444 640H358z" fill="#a8562a"/><path d="M346 604H456M352 622H450" stroke="#6b2f1a" stroke-width="4"/>
<path d="M330 592c8-14 16-8 20-14 6-8 12 0 18-6 8-6 14 2 22-2 10-6 16 2 24 0 10-4 14 4 22 2 10 0 14 10 32 20-18 10-120 12-138 0z" fill="#ffc83d"/><path d="M336 586l-16-8M352 578l-10-14M452 580l14-12M464 590l18-4M348 598l-14 12M450 598l16 10" stroke="#ffc83d" stroke-width="5" stroke-linecap="round"/>
<circle cx="374" cy="562" r="24" fill="#fff6cf" ${N}/><circle cx="374" cy="562" r="24" fill="none" stroke="#ffb52e" stroke-width="4"/>
<path d="M382 552c24-6 56 2 66 18 4 10-6 18-20 18-22 2-44-2-54-12z" fill="#fffaf2" data-d="#b9b6ea"/><path d="M400 552l-8 30M420 554l-8 32M438 560l-8 26" stroke="#c9c6f2" stroke-width="3"/>
<circle cx="376" cy="564" r="15" fill="#f8cba6" ${N}/><path d="M362 560c0-12 10-16 18-13-4 4-12 6-18 13z" fill="#8a4524" ${N}/><path d="M371 567q3 2 5 0M381 566q3 2 5-1" stroke="#5b2418" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
const LAMB = `<g transform="translate(560 640)"><path d="M-26-4v20M-10-2v20M14-2v20M28-4v18" stroke="#4a2030" stroke-width="7" stroke-linecap="round"/><path d="M-42-22c-8-18 10-30 22-24 6-14 28-14 34-2 14-8 30 4 26 18 12 8 4 26-10 24-8 10-24 8-30 2-10 8-24 6-28-2-12 2-20-8-14-16z" fill="#fffaf2" data-d="#b9b6ea"/><path d="M-60-34c4-10 24-12 28-2 3 14-4 24-14 24-10-1-16-10-14-22z" fill="#5a3040"/><path d="M-64-32l-8 6M-34-36l8 4" stroke="#5a3040" stroke-width="7" stroke-linecap="round"/><circle cx="-51" cy="-26" r="2.5" fill="#fff" ${N}/></g>`;
const STABLE = `<g><path d="M232 372 400 262 568 372V644H232z" fill="#e8781f" data-l="#ffd95c" data-d="#8c2a1c"/><ellipse cx="400" cy="560" rx="170" ry="120" fill="#ffe48a" ${N} filter="url(#soft)" opacity=".85"/>
<path d="M224 366h24v280h-24zM552 366h24v280h-24z" fill="#8a4524"/><path d="M180 386 400 226 620 386 600 412 400 268 200 412z" fill="#a8562a"/>
<path d="M172 384C176 366 196 362 208 350 250 316 330 262 400 206 470 262 550 316 592 350 604 362 624 366 628 384 624 398 608 398 600 386 592 376 582 390 572 380 560 362 544 372 532 354 520 344 508 352 498 334 484 324 470 328 458 308 440 298 424 288 400 266 376 288 362 300 344 310 330 326 318 322 304 336 292 352 280 342 268 354 254 372 242 362 230 380 218 390 206 376 200 386 190 398 176 398 172 384z" fill="#ffffff" data-d="#a9b4f2"/></g>`;
const CHURCH = `<g transform="translate(170 408) scale(.94)"><path d="M-40 0V-84H46V0z" fill="#ffcf9a" data-d="#d97f6a"/><path d="M-54-80 3-128 60-80z" fill="#d43a4c"/><path d="M-16-96V-186H22V-96z" fill="#ffdcae" data-d="#d97f6a"/><path d="M-24-182 3-240 30-182z" fill="#d43a4c"/><path d="M3-272v34M-9-260H15" stroke="#ffe9a0" stroke-width="6" stroke-linecap="round"/><path d="M-6-160a9 9 0 0 1 18 0v26H-6z" fill="#ffb52e" ${N}/><path d="M-10-2v-34a13 13 0 0 1 26 0v34z" fill="#8c2a1c"/><path d="M-32-40v-16a6 6 0 0 1 12 0v16zM26-40v-16a6 6 0 0 1 12 0v16z" fill="#ffb52e" ${N}/></g>`;

const SCENE = `<defs><filter id="soft"><feGaussianBlur stdDeviation="26"/></filter><clipPath id="ball"><circle cx="400" cy="390" r="352"/></clipPath><path id="rib" d="M96 868Q400 938 704 868"/></defs>
<g transform="translate(200 0)">
${/* đồ hai bên */ ''}
${pine(-16, 868, 1.72, '#0f7a52')}${pine(822, 868, 1.82, '#0f7a52')}
${put(THINGS.guitar[1], 782, 736, 2.6, -8)}${put(THINGS.violin[1], 896, 776, 1.8, 20)}
${gift(-34, 872, 150, 126, -4, '#e0203f', '#ffd3dc')}${gift(74, 880, 104, 88, 5, '#f59ab4', '#fff6e6')}${gift(748, 884, 112, 92, -5, '#f59ab4', '#fff6e6')}${gift(872, 878, 136, 104, 4, '#ffc83d', '#e0203f')}
${put(THINGS.chau[1].replace(/<path d="M50 0v20"[^>]*>/, ''), -132, 816, 1.55, -14)}
<circle cx="400" cy="390" r="360" fill="#8ea6f0" ${N}/>
<g clip-path="url(#ball)"><circle cx="400" cy="390" r="352" fill="#2b3f9e" data-l="#6d8cf0" data-d="#141d5c"/>
<circle cx="400" cy="134" r="270" data-g="#8fb0ff" data-o=".85"/><circle cx="400" cy="134" r="150" data-g="#ffe48a" data-o=".95"/>
<path d="M20 470C120 380 240 380 330 430 460 380 640 370 790 470V760H20z" fill="#b9c6fb" data-d="#6f7fdc"/>
${CHURCH}${pine(108, 470, .72)}${pine(290, 440, .5)}${pine(612, 452, .86)}${pine(690, 480, .64)}
<path d="M20 640C160 560 640 560 790 640V780H20z" fill="#eef1ff" data-d="#a9b4f2"/>
${STABLE}${JOSEPH}${MARY}${BABY}
<path d="M20 660C120 628 260 654 400 640 540 654 680 628 790 660V790H20z" fill="#ffffff" data-d="#b3bcf6"/>${LAMB}${pine(146, 676, .95)}${pine(676, 690, .8)}
<g stroke="#ffe48a" stroke-width="6" stroke-linecap="round"><path d="M400 26v18M318 60l13 13M482 60l-13 13M284 134h20M516 134h-20M326 204l12-10M474 204l-12-10"/></g>${star(400, 134, 74)}
${[[150, 180, 5], [246, 110, 7], [560, 96, 6], [640, 200, 8], [90, 300, 7], [704, 330, 6], [540, 250, 5], [270, 250, 5], [620, 300, 5], [330, 330, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" ${N}/>`).join('')}</g>
<path d="M118 250C146 160 214 92 300 62 236 116 186 180 160 262 150 292 108 288 118 250z" fill="#fff" opacity=".42" ${N}/><path d="M690 520C676 570 650 612 616 644 654 596 670 556 676 516 680 504 692 508 690 520z" fill="#fff" opacity=".45" ${N}/>
<circle cx="400" cy="390" r="354" fill="none" stroke="#dfe6ff" stroke-width="7" opacity=".8"/>
<path d="M176 716C300 760 500 760 624 716L676 860C700 900 660 912 640 912H160C140 912 100 900 124 860z" fill="#b01237" data-l="#f0506a" data-d="#5a0620"/><path d="M176 716C300 760 500 760 624 716L630 738C500 782 300 782 170 738z" fill="#ffc83d" data-d="#e2701f"/>
<path d="M66 806 112 822 100 884 40 900 72 858z" fill="#a50f33"/><path d="M734 806 688 822 700 884 760 900 728 858z" fill="#a50f33"/>
<path d="M84 812Q400 884 716 812L728 886Q400 960 72 886z" fill="#f0345a" data-l="#ff9db4" data-d="#b8103a"/>
<text font-family="Calistoga" font-size="58" fill="#fff6e6" text-anchor="middle" ${N}><textPath href="#rib" startOffset="50%">Gia đình HCQM</textPath></text>
</g>`;

// Màn xanh cắt giấy ở góc (góc trái, lật gương cho góc phải)
const blob = (y0, pts) => { let d = `M0 0H${pts[0][0] + 30}`; let [px, py] = [pts[0][0] + 30, 0]; for (const [x, y, r] of pts) { d += `A${r} ${r} 0 0 1 ${x} ${y}`; } return d + `L0 ${pts.at(-1)[1]}z`; };
const DRAPE = `${`<path d="M0 0H560C566 50 520 78 478 62 470 116 400 130 366 96 356 158 280 172 246 134 240 206 170 226 128 190 120 262 60 300 0 280z" fill="#0c5a40" data-l="#1f9c68" data-d="#07382a"/>`}
<path d="M0 0H440C442 44 396 66 360 48 350 100 284 112 252 78 240 138 170 146 142 112 132 180 60 206 0 186z" fill="#128a5c" data-l="#6fd39a" data-d="#0a5239"/>
<path d="M0 0H300C300 34 262 52 232 38 220 80 164 88 140 60 126 106 60 124 0 104z" fill="#2bab74" data-l="#b6efb0" data-d="#0f7a52"/>`;
// Màn nhung đỏ sân khấu (bên trái)
const CURTAIN = `<path d="M0 0H300C290 200 236 420 96 560 92 640 100 820 112 900H0z" fill="#c4163c" data-l="#ff6f88" data-d="#6d0826"/>${[[60, 0, 26], [128, 0, 50], [196, 0, 74], [258, 0, 92]].map(([x, , e], i) => `<path d="M${x - 16} 0h32C${x + 10} 220 ${x - e * .7} 420 ${40 + i * 10} 560 ${x - e} 420 ${x - 20} 200 ${x - 16} 0z" fill="#8c0c2e" ${N} opacity=".75"/>`).join('')}<path d="M22 590c8 100 4 220 8 310M58 590c4 100 8 220 14 310M86 590c4 100 6 200 14 310" stroke="#8c0c2e" stroke-width="13" fill="none" opacity=".75"/><path d="M-6 540C30 566 76 566 112 540L108 590C70 612 30 612-6 590z" fill="#ffc83d" data-d="#e2701f"/>`;
// Mái diềm (một nhịp 160, lặp ngang)
const AWN = `<path d="M0 0H160V52H0z" fill="#a50f33" ${N}/><path d="M0 60H80V74A40 34 0 0 1 0 74z" fill="#e0203f"/><path d="M80 60H160V74A40 34 0 0 1 80 74z" fill="#ff9db4"/><path d="M0 74A40 34 0 0 0 80 74 40 34 0 0 0 160 74" fill="none" stroke="#ffc83d" stroke-width="6"/><path d="M0 48H160V64H0z" fill="#ffc83d" ${N}/><path d="M0 60H160V64H0z" fill="#ee8a2a" ${N}/>`;
