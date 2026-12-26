import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import opentype from 'opentype.js';
import sharp from 'sharp';
import wawoff2 from 'wawoff2';
import { datos } from '../lib/fiesta';
import { banderines, color, confeti } from '../ilustraciones/fiesta';
import { fondoEscena, ninos } from '../ilustraciones/escena';

const require = createRequire(`${process.cwd()}/package.json`);

const fuente = async (archivo: string) => {
  const ttf = await wawoff2.decompress(await readFile(require.resolve(archivo)));
  return opentype.parse(new Uint8Array(ttf).buffer);
};

const cara = async (archivo: string) =>
  `data:image/png;base64,${(await sharp(`src/assets/ninos/${archivo}`).png().toBuffer()).toString('base64')}`;

export const GET = async () => {
  const pincel = await fuente('@fontsource/caveat-brush/files/caveat-brush-latin-400-normal.woff2');
  const nombre = await fuente('@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2');
  const cuerpo = await fuente('@fontsource/poppins/files/poppins-latin-700-normal.woff2');

  const texto = (f: any, valor: string, centro: number, y: number, ideal: number, ancho: number) => {
    const tam = Math.min(ideal, (ideal * ancho) / f.getAdvanceWidth(valor, ideal));
    return f.getPath(valor, centro - f.getAdvanceWidth(valor, tam) / 2, y, tam).toPathData(1);
  };
  const saludo = texto(pincel, '¡Estás invitado!', 290, 215, 96, 500);
  const fecha = `${datos.dia[0].toUpperCase()}${datos.dia.slice(1)}`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="${color.crema}"/>
    ${confeti(1200, 630, 60, 7, [[25, 100, 560, 600]])}
    <g transform="translate(100 -14)">${banderines(1000, 44, 11)}</g>
    <path transform="translate(4 4)" d="${saludo}" fill="#F7B27C"/><path d="${saludo}" fill="${color.marino}"/>
    <path d="${texto(cuerpo, `a la fiesta de ${datos.edad} años de`, 290, 268, 34, 480)}" fill="#BF440F"/>
    <path transform="rotate(-3 290 400)" d="${texto(nombre, datos.nombre, 290, 445, 200, 480)}" fill="${color.amarillo}" stroke="${color.marino}" stroke-width="22" stroke-linejoin="round" paint-order="stroke"/>
    <path d="${texto(cuerpo, fecha, 290, 528, 36, 490)}${texto(cuerpo, datos.hora, 290, 576, 36, 490)}" fill="${color.marino}"/>
    <g transform="translate(555 118) scale(.63)">
      ${fondoEscena}
      <path d="${texto(nombre, String(datos.edad), 500, 330, 330, 300)}" fill="${color.rojo}" stroke="${color.marino}" stroke-width="26" stroke-linejoin="round" paint-order="stroke"/>
      ${ninos(await cara('sonrie.webp'), await cara('rie.webp'))}
    </g>
  </svg>`;
  const imagen = await sharp(Buffer.from(svg)).jpeg({ quality: 86 }).toBuffer();
  return new Response(new Uint8Array(imagen), { headers: { 'Content-Type': 'image/jpeg' } });
};
