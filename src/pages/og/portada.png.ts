import empresas from '../../data/companies.json';
import { COLOR } from '../../lib/fmt';
import { caja, png } from '../../lib/og';

export const GET = () => png(
  caja({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', background: '#0f3d2e', color: '#fff', padding: 72, fontFamily: 'Manrope' },
    caja({ fontSize: 32, fontWeight: 800, color: '#7fd4a3' }, 'DividendoSeguro'),
    caja({ flexDirection: 'column' },
      caja({ fontSize: 72, fontWeight: 800, lineHeight: 1.1 }, '¿Es seguro el dividendo que cobras?'),
      caja({ fontSize: 32, color: '#c4e0d1', marginTop: 24 }, `Nota de 0 a 100 para ${empresas.length} empresas de EE. UU. y Europa`)),
    caja({ gap: 16 }, ...Object.entries(COLOR).map(([l, c]) =>
      caja({ background: '#fff', color: c, borderRadius: 14, padding: '12px 22px', fontSize: 28, fontWeight: 800 },
        `${empresas.filter(e => e.lectura === l).length} ${l}`)))));
