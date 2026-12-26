# Invitación de cumpleaños

Todo lo que cambia está en `src/data/fiesta.ts`. Cada cambio en `main` se publica solo en uno o dos minutos.

## Cambiar textos o fecha
1. Abre `src/data/fiesta.ts` en GitHub y toca el lápiz.
2. Cambia lo que está entre comillas y toca **Commit changes**.
3. Revisa la pestaña **Actions**: el check verde indica que ya se publicó.

La cuenta regresiva, el calendario y la imagen de WhatsApp se actualizan con esos datos.

## Agregar fotos
1. Sube las fotos a `src/assets/fotos` (jpg, png o webp), sin datos de ubicación.
2. Agrégalas en `fotos`: `{ archivo: 'foto1.jpg', descripcion: 'Qué se ve en la foto' }`.

El repositorio es público: no subas apellidos, la dirección exacta ni fotos que no quieras hacer públicas.

## Ver en tu computador
`npm install` y luego `npm run dev`. Requiere Node 24.
