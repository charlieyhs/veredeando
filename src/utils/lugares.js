import { sitiosTuristicos } from '../data/sitios';
import { municipios } from '../data/municipios';
import { distanciaKm } from './geo';

/** "1 sitio", "3 sitios". */
export const textoSitios = (n) => `${n} ${n === 1 ? 'sitio' : 'sitios'}`;

export const todosLosLugares = sitiosTuristicos;

const lugaresPorId = new Map(todosLosLugares.map((l) => [l.id, l]));
const municipiosPorSlug = new Map(municipios.map((m) => [m.slug, m]));

export const listarMunicipios = () => municipios;
export const obtenerLugar = (id) => lugaresPorId.get(id) ?? null;
export const obtenerMunicipio = (slug) => municipiosPorSlug.get(slug) ?? null;

export const lugaresDeMunicipio = (slug) => todosLosLugares.filter((l) => l.municipio === slug);

/** Copia de los lugares con `distancia` (km) desde `origen`, del más cercano al más lejano. */
export function ordenarPorDistancia(lugares, origen) {
  return lugares
    .map((l) => ({ ...l, distancia: distanciaKm(origen, l.coords) }))
    .sort((a, b) => a.distancia - b.distancia);
}

/** Otros lugares a menos de `radioKm` del lugar dado, del más cercano al más lejano. */
export function lugaresCercanos(lugar, radioKm = 20) {
  return ordenarPorDistancia(todosLosLugares.filter((l) => l.id !== lugar.id), lugar.coords)
    .filter((l) => l.distancia <= radioKm);
}

/** Los demás municipios con su `distancia` (km) en línea recta, del más cercano al más lejano. */
export function distanciasAMunicipios(municipio) {
  return ordenarPorDistancia(municipios.filter((m) => m.slug !== municipio.slug), municipio.coords);
}
