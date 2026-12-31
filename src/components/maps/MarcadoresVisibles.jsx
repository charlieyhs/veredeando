import { useEffect } from "react";
import L from 'leaflet';
import { useMap } from "react-leaflet";
import { useMediaQuery } from "@mui/material";

/**
 * Encuadra los lugares y municipios visibles cada vez que cambian los filtros.
 * En pantallas pequeñas encuadra solo los lugares, si hay: con toda la provincia
 * los pines quedan en una sola burbuja y casi ningún nombre cabe.
 * Leaflet mide el contenedor al montarse; en celular todavía no tiene su tamaño
 * final y el encuadre queda corrido. Por eso, igual que AjustarRecorrido, se
 * vuelve a encuadrar cuando el contenedor cambia de tamaño.
 */
const MarcadoresVisibles = ({ sitios, municipios = [] }) => {
  const map = useMap();
  const pantallaPequena = useMediaQuery("(max-width: 768px)", { noSsr: true });

  useEffect(() => {
    const visibles = pantallaPequena && sitios.length > 0 ? sitios : [...sitios, ...municipios];
    const coords = visibles.map((s) => s.coords);
    if (coords.length === 0) return undefined;
    const bounds = L.latLngBounds(coords);
    let ultimo = map.getSize();

    map.fitBounds(bounds, { padding: [30, 50], maxZoom: 15 });

    const observer = new ResizeObserver(() => {
      map.invalidateSize();
      const tamano = map.getSize();
      if (tamano.equals(ultimo)) return;
      ultimo = tamano;
      map.fitBounds(bounds, { padding: [30, 50], maxZoom: 15 });
    });
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [sitios, municipios, map, pantallaPequena]);

  return null;
};
export default MarcadoresVisibles;
