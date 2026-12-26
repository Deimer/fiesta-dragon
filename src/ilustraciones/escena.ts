import { estrella, polvo } from './fiesta';

export const fondoEscena = [polvo(130, 772, 1.2), polvo(870, 772, 1.2), polvo(500, 775, 0.9)].join('') +
  `<ellipse cx="275" cy="772" rx="170" ry="18" fill="#EBD8AE"/><ellipse cx="725" cy="772" rx="170" ry="18" fill="#EBD8AE"/>`;

const marcas = [
  [[0,0]],
  [[-24,21],[24,-21]],
  [[0,-29],[-30,22],[30,22]],
  [[-26,-26],[26,-26],[-26,26],[26,26]],
  [[-32,-32],[32,-32],[0,0],[-32,32],[32,32]],
  [[-21,-38],[21,-38],[-42,0],[42,0],[-21,38],[21,38]],
  [[0,-44],[-39,-22],[39,-22],[0,0],[-39,22],[39,22],[0,44]],
];

const esfera = (n: number, x: number, y: number, radio: number) => {
  const estrellas = marcas[n - 1].map(([a,b]) => estrella(a, b, n === 1 ? 42 : n <= 4 ? 26 : 20)).join('');
  return `<g transform="translate(${x} ${y}) scale(${radio / 100})">
    <defs>
      <radialGradient id="ambar-${n}" cx="42%" cy="36%" r="66%">
        <stop stop-color="#fff393"/><stop offset=".54" stop-color="#ffac22"/>
        <stop offset=".84" stop-color="#f6690b"/><stop offset="1" stop-color="#ffb831"/>
      </radialGradient>
    </defs>
    <circle r="97" fill="url(#ambar-${n})" stroke="#b74a0a" stroke-width="5"/>
    <circle r="90" fill="none" stroke="#ffdf65" stroke-width="4"/>
    <path d="${estrellas}" fill="#d62212" stroke="#ac230d" stroke-width="2"/>
    <ellipse cx="-50" cy="-54" rx="27" ry="12" transform="rotate(-42 -50 -54)" fill="white" opacity=".9"/>
    <circle cx="-73" cy="-21" r="7" fill="white" opacity=".85"/>
    <path d="M36 68Q62 57 73 27" fill="none" stroke="#ffe574" stroke-width="9" stroke-linecap="round"/>
  </g>`;
};

export const esferasIzquierda = esfera(4, 119, 100, 96) + esfera(2, 76, 325, 73)
  + esfera(6, 104, 562, 90) + esfera(1, 76, 790, 70);
export const esferasDerecha = esfera(7, 115, 115, 96) + esfera(3, 143, 390, 80)
  + esfera(5, 125, 680, 95);
