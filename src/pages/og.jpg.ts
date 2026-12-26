import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';
import { datos } from '../lib/fiesta';
import { destello, dragon, rayos } from '../ilustraciones/dragon';

const require = createRequire(`${process.cwd()}/package.json`);

const fuente = async (archivo: string) => {
  const ttf = await wawoff2.decompress(await readFile(require.resolve(archivo)));
  return opentype.parse(new Uint8Array(ttf).buffer);
};

export const GET = async () => {
  const titulo = await fuente('@fontsource/dela-gothic-one/files/dela-gothic-one-latin-400-normal.woff2');
  const cuerpo = await fuente('@fontsource/baloo-2/files/baloo-2-latin-700-normal.woff2');

  const trazo = (f: any, texto: string, x: number, y: number, ideal: number, ancho = Infinity) => {
    const tam = Math.min(ideal, (ideal * ancho) / f.getAdvanceWidth(texto, ideal));
    return f.getPath(texto, x, y, tam).toPathData(1);
  };
  const edad = trazo(titulo, String(datos.edad), 660, 470, 400, 340);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#FFD62E"/>
    <path d="${rayos(885, 315, 1300)}" fill="#FFEE9C"/>
    <path d="${destello(885, 315, 305, 225)}" fill="#fff" stroke="#1E1245" stroke-width="10" stroke-linejoin="round"/>
    <path d="${edad}" fill="#FF3D5E" stroke="#1E1245" stroke-width="11" stroke-linejoin="round" paint-order="stroke"/>
    <g transform="translate(805 185) scale(.84)">${dragon}</g>
    <g fill="#1E1245">
      <path d="${trazo(titulo, `¡${datos.nombre}`, 60, 190, 120, 470)}"/>
      <path d="${trazo(titulo, 'cumple', 60, 310, 100, 470)}"/>
      <path d="${trazo(titulo, `${datos.edad} años!`, 60, 425, 100, 470)}"/>
      <path d="${trazo(cuerpo, `${datos.dia[0].toUpperCase()}${datos.dia.slice(1)}, ${datos.hora}`, 62, 535, 42, 500)}"/>
    </g>
  </svg>`;
  const imagen = await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toBuffer();
  return new Response(new Uint8Array(imagen), { headers: { 'Content-Type': 'image/jpeg' } });
};
