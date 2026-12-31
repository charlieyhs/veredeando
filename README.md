# Veredeando

Mapa interactivo para descubrir sitios turísticos del occidente de Boyacá (Colombia). Muestra los sitios sobre un mapa, permite buscarlos y filtrarlos por experiencia y municipio, y cambiar a una vista de lista con tarjetas. Cada sitio abre una ficha con su descripción y qué se puede hacer allí.

> Los sitios, planes y empresas actuales son de ejemplo y están marcados así en la interfaz.

🔗 **Demo:** https://charlieyhs.github.io/veredeando/

## Funcionalidades

- **Mapa interactivo** con [Leaflet](https://leafletjs.com/) y tres estilos de capa: satélite (Esri), mapa (OSM Humanitarian) y suave (CARTO).
- **Marcadores por experiencia**: cascadas, miradores, minas, cultura, caminatas y aves, cada una con su color.
- **Filtros** por texto (nombre, descripción, ubicación; sin distinguir tildes ni mayúsculas) y por experiencia y municipio.
- **Vista mapa / lista**; la lista tiene enlace propio (`/?vista=lista`).
- **Ficha del sitio** en un diálogo (pantalla completa en pantallas pequeñas), con **Ver en mapa** para centrar el sitio y **Cómo llegar** para abrir la ruta en Google Maps o Waze.
- **Mi ubicación**: centra el mapa en la posición del usuario (geolocalización del navegador).
- **Planes turísticos** (`/planes`): recorridos de operadores con itinerario por día, ruta numerada en el mapa, precio, qué incluye y contacto por WhatsApp. Por ahora los planes y empresas son de ejemplo.
- **Mi plan** (`/mi-plan`): el viajero agrega sitios desde el pin, la lista o la ficha, los reparte por día, cambia el orden y abre la ruta de cada día en Google Maps. Se guarda en el navegador (`localStorage`), sin cuenta, y se comparte por WhatsApp con un enlace que contiene el plan (`/mi-plan?p=otanche.coscuez_san-martin&fecha=2027-02-15&personas=4`: `.` separa sitios y `_` separa días).
- **Páginas con URL propia** para cada plan (`/planes/:slug`), sitio (`/sitios/coscuez`) y municipio (`/municipios/:slug`), para compartirlas por enlace.
- **Diseño responsive**: en celular, los botones **Mapa** y **Mi plan** quedan fijos abajo; en dispositivos táctiles el marcador abre directamente la ficha; en escritorio muestra un popup previo.

## Tecnologías

| Área | Herramienta |
| --- | --- |
| UI | React 19 |
| Componentes | MUI 7 (Material UI) + Emotion |
| Mapas | Leaflet 1.9 + React Leaflet 5 |
| Rutas | React Router 7 |
| Build | Vite (rolldown-vite) |
| Calidad | ESLint 9 y Vitest |

## Requisitos

- Node.js 20.19+ o 22.12+ (lo que exige Vite 7)
- npm

## Primeros pasos

```bash
git clone https://github.com/charlieyhs/veredeando.git
cd veredeando
npm install
npm run dev
```

La app queda disponible en `http://localhost:5173/veredeando/`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Build de producción en la carpeta `dist/` |
| `npm run preview` | Sirve localmente el build de producción |
| `npm run lint` | Ejecuta ESLint |
| `npm test` | Ejecuta las pruebas de «Mi plan» y de las rutas de Google Maps |

## Estructura del proyecto

```
src/
├── App.jsx                     # Layout principal y rutas
├── main.jsx                    # Punto de entrada, tema de MUI
├── constants.js                # Constantes globales (colores)
├── data/
│   ├── sitios.js               # Catálogo de sitios turísticos
│   ├── municipios.js           # Municipios del occidente de Boyacá
│   └── planes.js               # Planes y empresas
├── context/                    # Contextos de filtros y de «Mi plan»
├── providers/                  # MapFiltersProvider (filtros) y MiPlanProvider (plan del viajero)
├── hooks/                      # useMapFilters y useMiPlan
├── utils/
│   ├── experiencias.js         # Experiencias: nombres y colores
│   ├── lugares.js              # Consultas de sitios y municipios
│   ├── planes.js               # Consultas y formato de planes, rutas de Google Maps
│   ├── miPlan.js               # Reglas de «Mi plan»: días, orden, guardado y enlace
│   ├── mapsUtil.js             # Íconos de los marcadores
│   └── texto.js                # Recorte de textos y normalización para búsquedas
├── components/miplan/          # Botón, días, datos del viaje y compartir de «Mi plan»
└── components/maps/
    ├── Mapa.jsx                # Contenedor: cabecera, filtros, vista mapa/lista
    ├── MapView.jsx             # Mapa Leaflet, capas y marcadores
    ├── EnfocarSitio.jsx        # Centra el mapa en un sitio ("Ver en mapa")
    ├── MapFilters.jsx          # Panel lateral de filtros
    ├── MapFooter.jsx           # Leyenda, selector de capa y botón de ubicación
    ├── CartasLugares.jsx       # Vista de lista (tarjetas)
    ├── PopupCard.jsx           # Popup del marcador (escritorio)
    ├── MarcadoresVisibles.jsx  # Ajusta el zoom para mostrar los sitios filtrados
    ├── UbicacionActual.jsx     # Centra el mapa en la ubicación del usuario
    └── dialogs/
        ├── DialogInfoSitio.jsx # Diálogo de la ficha y sus acciones
        ├── InfoSitio.jsx       # Contenido de la ficha del sitio
        └── ComoLlegar.jsx      # Enlaces de ruta a Google Maps y Waze
```

## Agregar un sitio turístico

Los sitios están en [`src/data/sitios.js`](src/data/sitios.js). Para añadir uno, agrega un objeto al arreglo `sitiosTuristicos`:

```js
{
  id: 'nombre-del-lugar',          // aparece en el enlace: /sitios/nombre-del-lugar
  municipio: 'otanche',            // slug de data/municipios.js
  nombre: 'Nombre del lugar',
  experiencias: ['CASCADAS', 'CAMINATAS'], // la primera define el color del pin
  descripcion: 'Descripción del lugar...',
  ubicacion: 'Vereda, Municipio, Boyacá',
  actividades: [{ id: 'nombre-del-lugar-1', nombre: 'Senderismo' }],
  coords: [5.65, -74.15],          // [latitud, longitud]
  demo: true,                      // sin verificar: se muestra como "Ejemplo"
}
```

Campos opcionales: `tiempoVisitaMin` (minutos de visita; «Mi plan» los suma por día y, si faltan, los muestra como pendientes), `imagen`, `galeria` (`[{ id, url }]`), `horario`, `precio` e `historia`. Se muestran solo si existen; agrégalos únicamente con información confirmada y fotos del lugar con permiso.

Quita `demo: true` solo cuando los datos del sitio estén verificados.

Las experiencias y sus colores se definen en [`src/utils/experiencias.js`](src/utils/experiencias.js).

## Agregar un plan turístico

Los planes y empresas están en [`src/data/planes.js`](src/data/planes.js). Un plan es una lista ordenada de paradas sobre sitios del catálogo:

```js
{
  id: 'p3',
  slug: 'nombre-del-plan',          // URL: /planes/nombre-del-plan
  titulo: 'Nombre del plan',
  empresaId: 'e1',                  // id de una empresa en `empresas`
  resumen: 'Descripción corta...',
  imagen: 'https://...',           // opcional
  duracionDias: 1,
  dificultad: 'Fácil',
  precio: { valor: 100000, moneda: 'COP', unidad: 'por persona' },
  puntoEncuentro: 'Lugar y hora',
  incluye: ['Guía'],
  noIncluye: ['Entradas'],
  paradas: [
    { sitioId: 'coscuez', dia: 1, duracion: '2 h', nota: 'Qué se hace aquí' },
  ],
}
```

Si la empresa tiene `whatsapp` (formato internacional, p. ej. `'573001234567'`), el plan muestra el botón **Reservar por WhatsApp**.

## Despliegue

La app se publica en **GitHub Pages** con GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)):

1. Cada push a `main` (o una ejecución manual del workflow) instala dependencias, corre `npm run lint`, `npm test` y `npm run build`.
2. Copia `dist/index.html` a `dist/404.html`, para que GitHub Pages cargue la app al entrar directo a una ruta como `/planes`.
3. El contenido de `dist/` se sube como artefacto y se despliega en Pages.
4. `vite.config.js` usa `base: "/veredeando/"`, que coincide con la ruta del repositorio en Pages.

La carpeta `dist/` no se versiona. En *Settings → Pages* el origen debe ser **GitHub Actions**.

## Créditos

- Teselas de mapa: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, Humanitarian OpenStreetMap Team, © CARTO, © Esri.
