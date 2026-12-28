// Tarjetas 1200x630 que se ven al compartir un enlace (X, WhatsApp, Substack).
// Se generan en la compilación. No llevan precios, porque una imagen no se actualiza.
import satori from 'satori';
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const fuente = (peso: number) =>
  readFileSync(join(process.cwd(), `node_modules/@fontsource/manrope/files/manrope-latin-${peso}-normal.woff`));
const fonts = ([500, 800] as const).map(weight => ({ name: 'Manrope', data: fuente(weight), weight, style: 'normal' as const }));

type Hijo = string | object | null | false | undefined;
export const caja = (style: Record<string, unknown>, ...children: Hijo[]) =>
  ({ type: 'div', props: { style: { display: 'flex', boxSizing: 'border-box', ...style }, children: children.filter(Boolean) } });

export const marca = () =>
  caja({ justifyContent: 'space-between', fontSize: 26, color: '#4a5a52', width: '100%' },
    caja({ fontWeight: 800, color: '#0f3d2e' }, 'DividendoSeguro'),
    caja({}, 'dividendoseguro.com'));

export async function png(arbol: object) {
  const svg = await satori(arbol as any, { width: 1200, height: 630, fonts });
  const img = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
  return new Response(new Uint8Array(img), { headers: { 'Content-Type': 'image/png' } });
}
