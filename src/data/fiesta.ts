// Este es el único archivo que necesitas editar para cambiar la invitación.
// OJO: el repositorio es público. No pongas aquí apellidos ni la dirección exacta.
// Los campos vacíos ('' o []) no se muestran en la página.

export const fiesta = {
  nombre: 'Noah',
  edad: 5,
  frase: 'Se buscan guerreros valientes para una gran batalla de juegos, risas y torta.',

  // Hora de Colombia, formato AÑO-MES-DÍAThora:minutos (24 horas).
  inicio: '2026-12-28T17:00',
  // Si queda vacío, el calendario reserva 3 horas y la página no muestra hora de cierre.
  fin: '',
  // Solo la fecha, por ejemplo '2026-12-27'.
  confirmarAntesDe: '',

  lugar: 'Barrio Las Trinitarias',
  notaLugar: 'Te enviamos la dirección exacta por WhatsApp cuando confirmes.',
  // Si pones un enlace de Google Maps, aparece el botón "Cómo llegar" y la ubicación será pública.
  mapa: '',

  // Con indicativo y sin espacios ni signos, por ejemplo '573001234567'.
  whatsapp: '573218849690',

  queLlevar: ['Ropa cómoda para entrenar y jugar', 'Toda tu energía de guerrero'],

  // Guarda las fotos en src/assets/fotos y escribe aquí el archivo y su descripción:
  // { archivo: 'foto1.jpg', descripcion: 'Noah soplando las velas' }
  fotos: [] as { archivo: string; descripcion: string }[],
};
