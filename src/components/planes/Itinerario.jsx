import { Link } from "react-router";
import { Box, Chip, Paper, Typography } from "@mui/material";
import { Schedule } from "@mui/icons-material";
import { distanciaKm } from "../../utils/geo";
import { colorSitio, textoExperiencias } from "../../utils/experiencias";

/* Piezas del itinerario que comparten los planes de empresas y «Mi plan». */

export const Seccion = ({ titulo, children }) => (
  <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, mb: 3 }}>
    <Typography variant="h6" component="h2" sx={{ fontWeight: "bold", color: "success.main", mb: 2 }}>
      {titulo}
    </Typography>
    {children}
  </Paper>
);

/** Una parada numerada. `children` son los controles para editarla, si los hay. */
export const Parada = ({ parada, children }) => {
  const { sitio } = parada;
  const color = colorSitio(sitio);
  return (
    <>
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <Box
          sx={{
            flexShrink: 0, width: 32, height: 32, borderRadius: "50%", bgcolor: "success.main", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold",
          }}
        >
          {parada.numero}
        </Box>
        {sitio.imagen && (
          <Box
            component="img"
            src={sitio.imagen}
            alt={sitio.nombre}
            loading="lazy"
            sx={{ width: { xs: 72, sm: 110 }, height: { xs: 72, sm: 80 }, objectFit: "cover", borderRadius: 2, flexShrink: 0 }}
          />
        )}
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography
            component={Link}
            to={`/sitios/${sitio.id}`}
            sx={{ fontWeight: "bold", color: "text.primary", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
          >
            {sitio.nombre}
          </Typography>
          <Box sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap", my: 0.5 }}>
            <Chip size="small" label={textoExperiencias(sitio)} sx={{ bgcolor: color, color: "#fff" }} />
            {sitio.demo && <Chip size="small" color="warning" label="Ejemplo" />}
            <Typography variant="body2" color="text.secondary" sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <Schedule fontSize="small" /> {parada.duracion ?? "Tiempo de visita pendiente"}
            </Typography>
          </Box>
          {parada.nota && <Typography variant="body2">{parada.nota}</Typography>}
        </Box>
      </Box>
      {/* Debajo de la fila, para que los controles quepan en celular aunque haya foto */}
      {children && <Box sx={{ pl: 6 }}>{children}</Box>}
    </>
  );
};

export const Trayecto = ({ desde, hasta }) => (
  <Typography variant="caption" color="text.secondary" sx={{ display: "block", ml: "15px", pl: 3, py: 1, borderLeft: "2px dashed", borderColor: "divider" }}>
    ≈ {distanciaKm(desde.sitio.coords, hasta.sitio.coords).toFixed(1)} km en línea recta
  </Typography>
);
