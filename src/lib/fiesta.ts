import { fiesta } from '../data/fiesta';

const ZONA = 'America/Bogota';
const HORA = 60 * 60 * 1000;

const leerFecha = (campo: string, valor: string) => {
  const fecha = new Date(`${valor}:00-05:00`);
  if (Number.isNaN(fecha.getTime())) throw new Error(`Revisa "${campo}" en src/data/fiesta.ts: "${valor}" no es una fecha válida.`);
  return fecha;
};

const whatsapp = fiesta.whatsapp.replace(/\D/g, '');
if (whatsapp.length < 11 && !process.env.BORRADOR) {
  throw new Error('Falta el número de WhatsApp con indicativo en src/data/fiesta.ts (por ejemplo 573001234567).');
}

const inicio = leerFecha('inicio', fiesta.inicio);
const fin = fiesta.fin ? leerFecha('fin', fiesta.fin) : new Date(inicio.getTime() + 3 * HORA);
if (fin <= inicio) throw new Error('En src/data/fiesta.ts, "fin" debe ser después de "inicio".');

const formato = (opciones: Intl.DateTimeFormatOptions) => (fecha: Date) =>
  new Intl.DateTimeFormat('es-CO', { timeZone: ZONA, ...opciones }).format(fecha);

const dia = (fecha: Date) => formato({ weekday: 'long', day: 'numeric', month: 'long' })(fecha).replace(',', '');
const hora = formato({ hour: 'numeric', minute: '2-digit', hour12: true });
const utc = (fecha: Date) => fecha.toISOString().replace(/[-:]|\.\d{3}/g, '');

const titulo = `Cumpleaños de ${fiesta.nombre}`;
const lugarCalendario = [fiesta.lugar, fiesta.mapa].filter(Boolean).join(' ');

export const datos = {
  ...fiesta,
  whatsapp,
  titulo,
  inicioMs: inicio.getTime(),
  finMs: fin.getTime(),
  dia: dia(inicio),
  hora: fiesta.fin ? `${hora(inicio)} a ${hora(fin)}` : hora(inicio),
  limite: fiesta.confirmarAntesDe
    ? dia(leerFecha('confirmarAntesDe', `${fiesta.confirmarAntesDe}T12:00`))
    : '',
  google: `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE',
    text: titulo,
    dates: `${utc(inicio)}/${utc(fin)}`,
    location: lugarCalendario,
  })}`,
};

const escapar = (texto: string) => texto.replace(/([\\,;])/g, '\\$1');

export const ics = () =>
  [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitacion//ES',
    'BEGIN:VEVENT',
    `UID:${utc(inicio)}-invitacion@deimer.github.io`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${utc(inicio)}`,
    `DTEND:${utc(fin)}`,
    `SUMMARY:${escapar(titulo)}`,
    `LOCATION:${escapar(lugarCalendario)}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapar(titulo)}`,
    'TRIGGER:-PT3H',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

export const ruta = (archivo: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${archivo}`;
