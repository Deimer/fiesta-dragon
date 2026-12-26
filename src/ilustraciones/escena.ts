import { color, globo, globoEstrella, ninoPulgar, ninoSaluda, polvo } from './fiesta';

// Los dos niños y sus globos. Lienzo de 1000 x 800. La edad se dibuja aparte.
export const fondoEscena = [polvo(130, 772, 1.2), polvo(870, 772, 1.2), polvo(500, 775, 0.9)].join('') +
  `<ellipse cx="275" cy="772" rx="170" ry="18" fill="#EBD8AE"/><ellipse cx="725" cy="772" rx="170" ry="18" fill="#EBD8AE"/>`;
export const ninos = (sonrie: string, rie: string) => `<g transform="translate(75 122) scale(1.04)">${ninoPulgar(sonrie)}</g><g transform="translate(517 122) scale(1.04)">${ninoSaluda(rie)}</g>`;

export const globosIzquierda = globo(150, 100, 74, color.naranja, 'estrella', 260) + globo(66, 270, 68, color.azul, 'rayo', 230) + globoEstrella(110, 500, 58, 190) + globo(60, 660, 66, color.rojo, 'rayo', 200);
export const globosDerecha = globo(70, 110, 74, color.rojo, 'estrella', 260) + globo(150, 290, 70, color.amarillo, 'rayo', 230) + globoEstrella(92, 520, 58, 190) + globo(150, 670, 64, color.azul, 'estrella', 200);
