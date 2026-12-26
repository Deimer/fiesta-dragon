// Ilustraciones originales, dibujadas para esta invitación.
const T = '#1C1216';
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
