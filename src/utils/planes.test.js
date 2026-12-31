import { describe, expect, it } from 'vitest';
import { rutasGoogleMaps } from './planes';

const paradas = (n) => Array.from({ length: n }, (_, i) => ({ sitio: { coords: [i + 1, -74] } }));
const datos = (url) => {
  const p = new URL(url).searchParams;
  return { origen: p.get('origin'), destino: p.get('destination'), intermedias: p.get('waypoints')?.split('|').length ?? 0 };
};

describe('rutasGoogleMaps', () => {
  it('usa una sola ruta hasta 4 paradas, desde la ubicación actual', () => {
    expect(rutasGoogleMaps([])).toEqual([]);
    expect(rutasGoogleMaps(paradas(1)).map(datos)).toEqual([{ origen: null, destino: '1,-74', intermedias: 0 }]);
    expect(rutasGoogleMaps(paradas(4)).map(datos)).toEqual([{ origen: null, destino: '4,-74', intermedias: 3 }]);
  });

  it('parte la ruta cuando hay más, sin pasar de 3 intermedias', () => {
    expect(rutasGoogleMaps(paradas(6)).map(datos)).toEqual([
      { origen: null, destino: '4,-74', intermedias: 3 },
      { origen: '4,-74', destino: '6,-74', intermedias: 1 },
    ]);
  });
});
