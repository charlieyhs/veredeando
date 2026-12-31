/** Experiencias por las que se filtran los sitios, en el orden en que se muestran. */
export const EXPERIENCIAS = [
  { id: 'CASCADAS', label: 'Cascadas', color: '#0096c7' },
  { id: 'MIRADORES', label: 'Miradores', color: '#ff5e5b' },
  { id: 'MINAS', label: 'Minas', color: '#00a878' },
  { id: 'CULTURA', label: 'Cultura', color: '#5c3bd6' },
  { id: 'CAMINATAS', label: 'Caminatas', color: '#e8590c' },
  { id: 'AVES', label: 'Aves', color: '#d6336c' },
];

const COLOR_DEFECTO = '#8e44ad';
const porId = new Map(EXPERIENCIAS.map((e) => [e.id, e]));

export const nombreExperiencia = (id) => porId.get(id)?.label ?? id;
export const colorExperiencia = (id) => porId.get(id)?.color ?? COLOR_DEFECTO;

/** La primera experiencia de un sitio define su color en el mapa y en las fichas. */
export const experienciaPrincipal = (sitio) => sitio.experiencias?.[0];
export const colorSitio = (sitio) => colorExperiencia(experienciaPrincipal(sitio));

/** "Cascadas · Caminatas" */
export const textoExperiencias = (sitio) => (sitio.experiencias ?? []).map(nombreExperiencia).join(' · ');
