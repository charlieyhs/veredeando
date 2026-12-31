/**
 * Catálogo de sitios. `id` es el nombre que aparece en el enlace (/sitios/coscuez):
 * no debe cambiar una vez publicado. `experiencias` usa los ids de
 * utils/experiencias.js; la primera define el color del pin.
 *
 * `demo: true` marca un sitio sin verificar: la interfaz lo muestra como
 * "Ejemplo". Quitarlo solo cuando se confirmen descripción, ubicación y fotos.
 */
export const sitiosTuristicos = [
  {
    id: 'santa-barbara',
    municipio: 'otanche',
    nombre: 'Santa Bárbara',
    experiencias: ['CULTURA', 'CAMINATAS'],
    imagen: 'https://raw.githubusercontent.com/charlieyhs/veredeando-imagenes/main/lugares/santa_barbara.avif',
    descripcion: 'Encantador pueblo colonial ubicado en las montañas de Boyacá, conocido por su arquitectura bien conservada y sus calles empedradas. Un destino perfecto para quienes buscan conectarse con la historia y la naturaleza.',
    ubicacion: 'Santa Bárbara, Boyacá',
    actividades: [
      { id: 'santa-barbara-1', nombre: 'Recorrido arquitectónico' },
      { id: 'santa-barbara-2', nombre: 'Fotografía patrimonial' },
      { id: 'santa-barbara-3', nombre: 'Gastronomía local' },
      { id: 'santa-barbara-4', nombre: 'Caminata ecológica' }
    ],
    coords: [5.652937580792047,-74.1565051674843],
    demo: true,
  },
  {
    id: 'otanche',
    municipio: 'otanche',
    nombre: 'Otanche',
    experiencias: ['CASCADAS', 'CAMINATAS', 'AVES'],
    descripcion: 'Paraíso natural rodeado de cascadas, ríos cristalinos y bosques exuberantes. Ideal para los amantes del ecoturismo y las actividades al aire libre.',
    ubicacion: 'Otanche, Boyacá',
    actividades: [
      { id: 'otanche-1', nombre: 'Rappel en cascadas' },
      { id: 'otanche-2', nombre: 'Senderismo' },
      { id: 'otanche-3', nombre: 'Avistamiento de aves' },
      { id: 'otanche-4', nombre: 'Camping' },
      { id: 'otanche-5', nombre: 'Natación en ríos' }
    ],
    coords: [5.657778, -74.180556],
    demo: true,
  },
  {
    id: 'san-martin',
    municipio: 'otanche',
    nombre: 'San Martín',
    experiencias: ['CULTURA'],
    descripcion: 'Pueblo lleno de tradiciones culturales y festividades únicas. Conoce la rica historia y las costumbres ancestrales del occidente boyacense.',
    ubicacion: 'San Martín, Boyacá',
    actividades: [
      { id: 'san-martin-1', nombre: 'Tour cultural' },
      { id: 'san-martin-2', nombre: 'Artesanías locales' },
      { id: 'san-martin-3', nombre: 'Festivales tradicionales' },
      { id: 'san-martin-4', nombre: 'Gastronomía típica' }
    ],
    coords: [5.6631272, -74.1256534],
    demo: true,
  },
  {
    id: 'coscuez',
    municipio: 'san-pablo-de-borbur',
    nombre: 'Coscuez',
    experiencias: ['MIRADORES', 'MINAS', 'CAMINATAS'],
    descripcion: 'Famosa por sus impresionantes miradores naturales que ofrecen vistas panorámicas de los valles y montañas del occidente de Boyacá. Un destino imperdible para los amantes de los paisajes.',
    ubicacion: 'Coscuez, Boyacá',
    actividades: [
      { id: 'coscuez-1', nombre: 'Fotografía de paisajes' },
      { id: 'coscuez-2', nombre: 'Amaneceres y atardeceres' },
      { id: 'coscuez-3', nombre: 'Caminatas panorámicas' },
      { id: 'coscuez-4', nombre: 'Picnic' }
    ],
    coords: [5.6260903, -74.1555653],
    demo: true,
  },
];