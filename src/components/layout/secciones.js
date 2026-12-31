import { LocationCity, Luggage, Map, Tour } from "@mui/icons-material";

/** Secciones principales del sitio. Las usan el menú superior y el footer. */
export const SECCIONES = [
  { to: "/", label: "Explorar mapa", icono: Map, end: true },
  { to: "/municipios", label: "Municipios", icono: LocationCity },
  { to: "/planes", label: "Planes turísticos", icono: Tour },
  { to: "/mi-plan", label: "Mi plan", icono: Luggage, contador: true },
];
