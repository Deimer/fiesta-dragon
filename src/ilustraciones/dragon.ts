const T = '#1E1245';
const PIEL = '#12B5A6';
const CLARO = '#8FEBDC';
const CORAL = '#FF3D5E';
const AMARILLO = '#FFD62E';

const miembro = (d: string) =>
  `<path d="${d}" stroke="${T}" stroke-width="62"/><path d="${d}" stroke="${PIEL}" stroke-width="46"/>`;

// Dragoncito original, dibujado para esta invitación. Lienzo de 440 x 480.
export const dragon = `
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
  <path d="M275 385C360 420 410 370 385 305" stroke="${T}" stroke-width="50"/>
  <path d="M385 325C350 300 362 262 392 240C396 262 432 268 424 304C420 324 402 334 385 325Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <path d="M275 385C360 420 410 370 385 318" stroke="${PIEL}" stroke-width="34"/>
  <path d="M150 300C100 262 62 268 34 296C62 298 62 314 58 332C82 322 96 332 98 350C116 336 136 336 152 344Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <path d="M290 300C330 262 352 262 372 276C352 286 352 302 354 316C334 314 322 326 318 342Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  ${miembro('M178 400L160 438')}${miembro('M262 400L282 438')}
  <ellipse cx="150" cy="450" rx="42" ry="24" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <ellipse cx="292" cy="450" rx="42" ry="24" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <ellipse cx="220" cy="342" rx="84" ry="92" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <ellipse cx="220" cy="350" rx="54" ry="70" fill="${CLARO}"/>
  <path d="M138 362C190 384 250 384 302 362L300 390C250 410 190 410 142 390Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <path d="M226 392L206 434L228 428L238 442L246 390Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <circle cx="232" cy="390" r="15" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  ${miembro('M154 306C116 326 116 350 148 352')}
  <circle cx="156" cy="350" r="32" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <path d="M146 340V358M160 338V358" stroke="${T}" stroke-width="7"/>
  ${miembro('M290 296C340 270 358 210 356 130')}
  <circle cx="356" cy="104" r="40" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <path d="M340 72V94M358 68V92M376 74V94M330 108H372" stroke="${T}" stroke-width="7"/>
  <path d="M118 96C70 82 36 96 10 74C14 112 44 128 74 122C50 138 40 152 20 156C56 172 98 158 124 128Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <path d="M142 74C122 52 122 24 138 6C148 30 172 40 180 58Z" fill="${AMARILLO}" stroke="${T}" stroke-width="8"/>
  <path d="M270 74C290 52 290 24 274 6C264 30 240 40 232 58Z" fill="${AMARILLO}" stroke="${T}" stroke-width="8"/>
  <path d="M206 54C104 54 88 122 98 172C106 226 150 252 206 252C262 252 306 226 314 172C324 122 308 54 206 54Z" fill="${PIEL}" stroke="${T}" stroke-width="8"/>
  <path d="M206 176C150 176 124 190 126 212C130 236 164 246 206 246C248 246 282 236 286 212C288 190 262 176 206 176Z" fill="${CLARO}"/>
  <path d="M106 104C160 84 252 84 306 104L312 132C252 112 160 112 100 132Z" fill="${CORAL}" stroke="${T}" stroke-width="8"/>
  <ellipse cx="160" cy="158" rx="20" ry="27" fill="#fff" stroke="${T}" stroke-width="7"/>
  <ellipse cx="252" cy="158" rx="20" ry="27" fill="#fff" stroke="${T}" stroke-width="7"/>
  <ellipse cx="165" cy="162" rx="11" ry="16" fill="${T}"/><ellipse cx="247" cy="162" rx="11" ry="16" fill="${T}"/>
  <circle cx="169" cy="155" r="5" fill="#fff"/><circle cx="251" cy="155" r="5" fill="#fff"/>
  <path d="M136 132L178 142M276 132L234 142" stroke="${T}" stroke-width="10"/>
  <path d="M194 190V194M218 190V194" stroke="${T}" stroke-width="9"/>
  <path d="M168 208C190 216 222 216 244 208C240 234 224 240 206 240C188 240 172 234 168 208Z" fill="${T}" stroke="${T}" stroke-width="6"/>
  <path d="M190 232C196 224 216 224 222 232C214 237 198 237 190 232Z" fill="${CORAL}"/>
  <path d="M180 212L186 224L193 214Z" fill="#fff"/>
  <path d="M118 190h.1M294 190h.1" stroke="${CORAL}" stroke-width="20" opacity=".75"/>
</g>`;

export const rayos = (cx: number, cy: number, radio: number, cantidad = 22) =>
  Array.from({ length: cantidad }, (_, i) => {
    const a = (i / cantidad) * Math.PI * 2;
    const ancho = (Math.PI / cantidad) * (i % 3 === 0 ? 0.75 : 0.45);
    const p = (ang: number) => `${(cx + Math.cos(ang) * radio).toFixed(0)} ${(cy + Math.sin(ang) * radio).toFixed(0)}`;
    return `M${cx} ${cy}L${p(a - ancho)}L${p(a + ancho)}Z`;
  }).join('');

export const destello = (cx: number, cy: number, fuera: number, dentro: number, puntas = 16) =>
  `M${Array.from({ length: puntas * 2 }, (_, i) => {
    const a = (i / (puntas * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? dentro : fuera * (i % 4 ? 0.86 : 1);
    return `${(cx + Math.cos(a) * r).toFixed(0)} ${(cy + Math.sin(a) * r).toFixed(0)}`;
  }).join('L')}Z`;
