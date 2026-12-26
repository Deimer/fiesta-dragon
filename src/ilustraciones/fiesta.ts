// Ilustraciones originales, dibujadas para esta invitación.
const T = '#1C1216';
const PIEL = '#F4BA90';
const SOMBRA = '#D99A75';
export const color = { marino: '#16264F', amarillo: '#FBC937', naranja: '#F08A2B', azul: '#2F6DB5', rojo: '#E4473B', crema: '#FFF8E3' };

const linea = (d: string, ancho: number, c: string) => `<path d="${d}" stroke="${T}" stroke-width="${ancho + 10}"/><path d="${d}" stroke="${c}" stroke-width="${ancho}"/>`;

export const estrella = (cx: number, cy: number, r: number, giro = 0, dentro = 0.5) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2 + (giro * Math.PI) / 180;
    const q = i % 2 ? r * dentro : r;
    return `${(cx + Math.cos(a) * q).toFixed(1)} ${(cy + Math.sin(a) * q).toFixed(1)}`;
  }).join('L')}Z`;

export const rayo = (x: number, y: number, k = 1) =>
  `M${x + 6 * k} ${y - 24 * k}L${x - 13 * k} ${y + 4 * k}L${x - 1 * k} ${y + 4 * k}L${x - 7 * k} ${y + 24 * k}L${x + 14 * k} ${y - 6 * k}L${x + 2 * k} ${y - 6 * k}Z`;

const manoAbierta = (cx: number, cy: number, angulo: number, pulgar: number, c = PIEL) => {
  const dedo = (g: number, l: number) => {
    const a = (g * Math.PI) / 180;
    return `M${cx} ${cy}L${(cx + Math.cos(a) * l).toFixed(0)} ${(cy + Math.sin(a) * l).toFixed(0)}`;
  };
  const d = [-36, -12, 12, 36].map((g) => dedo(angulo + g, 38)).join('') + dedo(angulo + pulgar, 32);
  return `<path d="${d}" stroke="${T}" stroke-width="22"/><circle cx="${cx}" cy="${cy}" r="23" fill="${T}"/><path d="${d}" stroke="${c}" stroke-width="12"/><circle cx="${cx}" cy="${cy}" r="18" fill="${c}"/>`;
};
const puno = (cx: number, cy: number, c = PIEL) =>
  `<circle cx="${cx}" cy="${cy}" r="25" fill="${c}" stroke="${T}" stroke-width="5"/><path d="M${cx - 9} ${cy - 4}v13M${cx + 1} ${cy - 4}v14M${cx + 11} ${cy - 4}v12" stroke="${T}" stroke-width="4"/>`;

const sombra = (d: string) => `<path d="${d}" fill="#3A1030" opacity=".17"/>`;
const pliegue = (d: string) => `<path d="${d}" stroke="${T}" stroke-width="3.5"/>`;

const piernas = (tela: string, bota: string, suela: string) => `
  <path d="M138 460H262C280 498 298 538 292 574Q254 588 215 574L201 522L187 574Q148 588 109 574C103 538 121 498 138 460Z" fill="${tela}" stroke="${T}" stroke-width="5"/>
  ${sombra('M138 462L156 462C142 500 128 540 130 579L111 573C106 538 122 498 138 462ZM204 524L222 500C222 530 226 556 236 578L216 573Z')}
  ${pliegue('M200 500V522M118 552Q134 562 150 558M284 552Q268 562 252 558M168 490Q160 508 162 526M238 488Q246 506 246 522')}
  <path d="M112 576Q150 589 186 576L189 606Q188 618 174 618H92Q78 616 84 602Q92 590 112 590ZM290 576Q252 589 216 576L213 606Q214 618 228 618H310Q324 616 318 602Q310 590 290 590Z" fill="${bota}" stroke="${T}" stroke-width="5"/>
  ${sombra('M112 577Q124 583 134 584L128 616H92Q82 614 86 603Q94 591 112 591ZM216 577Q228 583 238 584L236 616H228Q216 616 215 606Z')}
  <path d="M83 610H187M215 610H319" stroke="${suela}" stroke-width="5"/>`;

const grupo = (d: string) => `<g fill="none" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;

// Las caras vienen de la tarjeta de la familia; los cuerpos y trajes son originales.
// Lienzo de cada niño: viewBox="-20 -90 440 720"
const ROJO = '#C9314A';
const CREMA = '#FFF1CF';
export const ninoPulgar = (cara: string) => grupo(`
  ${piernas(CREMA, color.marino, color.amarillo)}
  ${linea('M140 410L66 454', 24, PIEL)}${manoAbierta(40, 470, 150, -82)}
  <path d="M150 374C122 384 100 402 82 418L108 462C124 452 142 440 156 432Z" fill="${ROJO}" stroke="${T}" stroke-width="5"/>
  <path d="M86 417L111 459" stroke="${T}" stroke-width="18"/><path d="M86 417L111 459" stroke="${CREMA}" stroke-width="9"/>
  ${linea('M306 430L344 424', 24, PIEL)}
  <path d="M252 374C282 382 304 398 322 412L300 458C284 450 264 440 248 432Z" fill="${ROJO}" stroke="${T}" stroke-width="5"/>
  <path d="M319 413L299 456" stroke="${T}" stroke-width="18"/><path d="M319 413L299 456" stroke="${CREMA}" stroke-width="9"/>
  <path d="M136 452H264L276 500Q200 516 124 500Z" fill="${ROJO}" stroke="${T}" stroke-width="5"/>
  <path d="M144 374Q200 350 256 374L266 470Q200 484 134 470Z" fill="${ROJO}" stroke="${T}" stroke-width="5"/>
  <path d="M176 330V366L200 412L224 366V330" fill="${SOMBRA}" stroke="${T}" stroke-width="5"/>
  <path d="M166 362L216 462M234 362L200 420" stroke="${T}" stroke-width="22"/><path d="M166 362L216 462M234 362L200 420" stroke="${CREMA}" stroke-width="13"/>
  ${sombra('M146 376L160 370L160 474L136 470ZM128 484L160 490L158 506L125 500Z')}
  ${pliegue('M254 400Q246 412 248 428M148 404Q156 414 154 430M232 440Q246 444 256 438')}
  <path d="M133 456Q200 472 267 456L269 478Q200 494 131 478Z" fill="${color.amarillo}" stroke="${T}" stroke-width="5"/>
  <path d="M190 484L168 534L190 536L204 490M204 490L216 532L236 522L216 482" fill="${color.amarillo}" stroke="${T}" stroke-width="5"/>
  <rect x="188" y="464" width="30" height="26" rx="9" fill="${color.amarillo}" stroke="${T}" stroke-width="5"/>
  <path d="M362 406L358 372" stroke="${T}" stroke-width="27"/>${puno(364, 416)}<path d="M361 402L358 372" stroke="${PIEL}" stroke-width="17"/>
  <image href="${cara}" x="3.5" y="-42.5" width="307.5" height="400.5"/>`);

const VERDE = '#1F8F86';
export const ninoSaluda = (cara: string) => grupo(`
  <path d="M170 380C110 396 92 440 50 450C72 466 96 466 114 458C110 476 98 490 84 498C130 502 164 470 190 410Z" fill="${color.naranja}" stroke="${T}" stroke-width="5"/>
  ${pliegue('M150 412Q124 432 114 458')}
  ${piernas(VERDE, color.amarillo, color.naranja)}
  ${linea('M252 402L336 412L362 366', 34, VERDE)}${manoAbierta(374, 338, -74, -80, color.amarillo)}
  <path d="M350 372L378 384" stroke="${T}" stroke-width="22"/><path d="M350 372L378 384" stroke="${color.amarillo}" stroke-width="13"/>
  ${linea('M150 402L88 442L70 408', 34, VERDE)}${puno(62, 388, color.amarillo)}
  <path d="M144 376Q200 352 256 376L264 478Q200 492 136 478Z" fill="${VERDE}" stroke="${T}" stroke-width="5"/>
  ${sombra('M146 378L162 370L160 484L138 478Z')}
  ${pliegue('M250 408Q240 420 242 436M238 452Q250 456 258 450')}
  <path d="${estrella(204, 436, 27)}" fill="${color.amarillo}" stroke="${T}" stroke-width="5"/>
  <path d="M135 466Q200 480 265 466L267 487Q200 502 133 487Z" fill="${color.marino}" stroke="${T}" stroke-width="5"/>
  <rect x="186" y="468" width="30" height="28" rx="7" fill="${color.amarillo}" stroke="${T}" stroke-width="5"/>
  <path d="M146 368Q200 336 256 368Q262 392 202 402Q140 394 146 368Z" fill="${color.naranja}" stroke="${T}" stroke-width="5"/>
  ${pliegue('M160 382Q200 396 240 380')}
  <image href="${cara}" x="83" y="-17.75" width="264" height="375"/>`);

type Dibujo = 'rayo' | 'estrella' | 'brillo';
export const globo = (x: number, y: number, r: number, c: string, dibujo: Dibujo, largo = 150) => {
  const figura = {
    rayo: `<path d="${rayo(x - r * 0.1, y + r * 0.1, r / 38)}" fill="${c === color.amarillo ? color.rojo : color.amarillo}"/>`,
    estrella: `<path d="${estrella(x, y + r * 0.05, r * 0.5, 8)}" fill="${c === color.crema ? color.rojo : color.crema}"/>`,
    brillo: '',
  }[dibujo];
  return `<path d="M${x} ${y + r * 1.25}q${r * 0.3} ${largo * 0.3} 0 ${largo * 0.55}t${-r * 0.1} ${largo * 0.45}" fill="none" stroke="#5B6B8C" stroke-width="3"/>
  <path d="M${x} ${y + r * 1.14}l${-r * 0.13} ${r * 0.17}h${r * 0.26}Z" fill="${c}" stroke="${color.marino}" stroke-width="3" stroke-linejoin="round"/>
  <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${c}" stroke="${color.marino}" stroke-width="3.5"/>
  ${figura}<path d="M${x - r * 0.68} ${y - r * 0.2}Q${x - r * 0.6} ${y - r * 0.72} ${x - r * 0.2} ${y - r * 0.86}" fill="none" stroke="#fff" stroke-width="${r * 0.13}" stroke-linecap="round" opacity=".75"/>`;
};

export const globoEstrella = (x: number, y: number, r: number, largo = 130) =>
  `<path d="M${x} ${y + r * 0.6}q${r * 0.3} ${largo * 0.3} 0 ${largo * 0.55}t0 ${largo * 0.45}" fill="none" stroke="#5B6B8C" stroke-width="3"/>
  <path d="${estrella(x, y, r, -8, 0.58)}" fill="${color.amarillo}" stroke="${color.marino}" stroke-width="16" stroke-linejoin="round"/><path d="${estrella(x, y, r, -8, 0.58)}" fill="${color.amarillo}" stroke="${color.amarillo}" stroke-width="9" stroke-linejoin="round"/>
  <path d="M${x - r * 0.3} ${y - r * 0.2}L${x - r * 0.1} ${y - r * 0.55}" stroke="#fff" stroke-width="${r * 0.13}" stroke-linecap="round" opacity=".8"/>`;

export const banderines = (ancho: number, caida: number, cantidad = 9) => {
  const tonos = [color.naranja, color.azul, color.rojo, color.amarillo];
  const y = (x: number) => 4 * caida * (x / ancho) * (1 - x / ancho);
  const paso = ancho / cantidad;
  return Array.from({ length: cantidad }, (_, i) => {
    const a = i * paso + paso * 0.06, b = (i + 1) * paso - paso * 0.06, m = (a + b) / 2;
    const c = tonos[i % 4];
    const giro = ((y(b) - y(a)) / (b - a)) * paso;
    const cy = y(m) + paso * 0.36;
    const marca = i % 2 ? rayo(m - giro * 0.3, cy, paso / 105) : estrella(m - giro * 0.3, cy, paso * 0.17);
    return `<path d="M${a.toFixed(1)} ${y(a).toFixed(1)}L${b.toFixed(1)} ${y(b).toFixed(1)}L${(m - giro).toFixed(1)} ${(y(m) + paso * 1.05).toFixed(1)}Z" fill="${c}"/><path d="${marca}" fill="${c === color.amarillo ? color.rojo : color.amarillo}"/>`;
  }).join('') + `<path d="M0 0Q${ancho / 2} ${caida * 2} ${ancho} 0" fill="none" stroke="${color.marino}" stroke-width="4"/>`;
};

export const confeti = (ancho: number, alto: number, cantidad: number, semilla = 7, libres: number[][] = []) => {
  let s = semilla;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const tonos = [color.rojo, color.amarillo, color.azul, color.naranja];
  return Array.from({ length: cantidad }, (_, i) => {
    const x = (azar() * ancho).toFixed(0), y = (azar() * alto).toFixed(0), g = (azar() * 180).toFixed(0);
    if (libres.some(([a, b, c, d]) => +x > a && +x < c && +y > b && +y < d)) return '';
    const forma = i % 4 === 3 ? '<circle r="5"/>' : '<path d="M-10 -4Q0 -10 10 -4L10 5Q0 -1 -10 5Z"/>';
    return `<g transform="translate(${x} ${y}) rotate(${g})" fill="${tonos[i % 4]}">${forma}</g>`;
  }).join('');
};

export const polvo = (x: number, y: number, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-70 0a24 24 0 0 1 10 -44a34 34 0 0 1 60 -18a28 28 0 0 1 46 24a22 22 0 0 1 14 38Z" fill="#F3E2BF" stroke="#D9C296" stroke-width="4" stroke-linejoin="round"/></g>`;
