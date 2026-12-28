import empresas from '../../data/companies.json';
import { COLOR, FONDO, pct, dinero } from '../../lib/fmt';
import { caja, marca, png } from '../../lib/og';

type Empresa = (typeof empresas)[number];
export const getStaticPaths = () => empresas.map(e => ({ params: { id: e.id }, props: { e } }));

const dato = (titulo: string, valor: string) =>
  caja({ flexDirection: 'column', width: 220 },
    caja({ fontSize: 22, color: '#4a5a52' }, titulo),
    caja({ fontSize: 38, fontWeight: 800, marginTop: 4 }, valor));

export function GET({ props: { e } }: { props: { e: Empresa } }) {
  const color = COLOR[e.lectura];
  const barras = e.historico.filter(h => h.dpa !== null).slice(-12);
  const max = Math.max(...barras.map(h => h.dpa ?? 0), 0.0001);
  return png(
    caja({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', background: '#fbfbf8', color: '#14231c', padding: 60, fontFamily: 'Manrope' },
      marca(),
      caja({ justifyContent: 'space-between', alignItems: 'center', width: '100%' },
        caja({ flexDirection: 'column', width: 760 },
          caja({ fontSize: 28, fontWeight: 800, color: '#1f6b4f' }, e.ticker),
          caja({ fontSize: e.nombre.length > 22 ? 48 : 66, fontWeight: 800, lineHeight: 1.1 }, e.nombre),
          caja({ fontSize: 28, color: '#4a5a52', marginTop: 10 }, 'Seguridad del dividendo')),
        caja({ flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: 260, height: 210, borderRadius: 28, background: FONDO[e.lectura], color },
          caja({ fontSize: 110, fontWeight: 800, lineHeight: 1 }, String(e.nota)),
          caja({ fontSize: 30, fontWeight: 800, marginTop: 8 }, e.lectura))),
      caja({ justifyContent: 'space-between', alignItems: 'flex-end', width: '100%' },
        caja({ gap: 12 },
          dato('Dividendo anual', dinero(e.dividendo, e.divisaDividendo)),
          dato('Años subiendo', String(e.anosSubiendo ?? '—')),
          dato('Crec. 5 años', pct(e.metricas.crecDiv5))),
        barras.length > 1 && caja({ flexDirection: 'column', alignItems: 'flex-end' },
          caja({ alignItems: 'flex-end', height: 110, gap: 6 }, ...barras.map((h, i) =>
            caja({ width: 22, height: Math.max(3, 110 * (h.dpa ?? 0) / max), borderRadius: 3, background: i === barras.length - 1 ? '#7fd4a3' : '#1f6b4f' }))),
          caja({ fontSize: 20, color: '#4a5a52', marginTop: 8 }, `Dividendo por acción ${barras[0].ano}–${barras[barras.length - 1].ano}`)))));
}
