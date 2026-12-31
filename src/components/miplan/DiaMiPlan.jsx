import { Fragment } from "react";
import { Alert, Box, Button, IconButton, MenuItem, Paper, TextField, Typography } from "@mui/material";
import { ArrowDownward, ArrowUpward, DeleteOutline, Directions } from "@mui/icons-material";
import { Parada, Trayecto } from "../planes/Itinerario";
import { useMiPlan } from "../../hooks/useMiPlan";
import { rutasGoogleMaps } from "../../utils/planes";
import { formatearMinutos, resumenDia } from "../../utils/miPlan";

const textoParadas = (n) => `${n} ${n === 1 ? "parada" : "paradas"}`;

/** "Visitas: 2 h · falta el tiempo de 1 sitio" */
function textoTiempo({ minutos, pendientes }) {
  if (minutos === 0) return "Tiempo de visita pendiente";
  const faltan = pendientes > 0 ? ` · falta el tiempo de ${pendientes} ${pendientes === 1 ? "sitio" : "sitios"}` : "";
  return `Visitas: ${formatearMinutos(minutos)}${faltan}`;
}

const Controles = ({ parada, posicion, ultima, totalDias }) => {
  const { mover, pasarADia, quitar } = useMiPlan();
  const { sitioId, sitio, dia } = parada;
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 1 }}>
      {totalDias > 1 && (
        <TextField
          select
          size="small"
          label="Día"
          color="success"
          value={dia}
          onChange={(e) => pasarADia(sitioId, Number(e.target.value))}
          slotProps={{ select: { SelectDisplayProps: { "aria-label": `Día de ${sitio.nombre}` } } }}
          sx={{ width: 84, mr: "auto" }}
        >
          {Array.from({ length: totalDias }, (_, i) => (
            <MenuItem key={i + 1} value={i + 1}>{i + 1}</MenuItem>
          ))}
        </TextField>
      )}
      <IconButton aria-label={`Subir ${sitio.nombre}`} disabled={posicion === 0} onClick={() => mover(sitioId, -1)}>
        <ArrowUpward />
      </IconButton>
      <IconButton aria-label={`Bajar ${sitio.nombre}`} disabled={ultima} onClick={() => mover(sitioId, 1)}>
        <ArrowDownward />
      </IconButton>
      <IconButton aria-label={`Quitar ${sitio.nombre}`} onClick={() => quitar(sitioId)}>
        <DeleteOutline />
      </IconButton>
    </Box>
  );
};

/** Un día del plan. Con `editable` se puede reordenar, cambiar de día y quitar. */
const DiaMiPlan = ({ dia, paradas, totalDias, editable = false }) => {
  const { quitarDia } = useMiPlan();
  const resumen = resumenDia(paradas.map((p) => p.sitio));
  const rutas = rutasGoogleMaps(paradas);
  const consejo = totalDias > 1 ? "Pasa algún sitio a otro día." : "Agrega otro día y reparte los sitios.";

  return (
    <Paper component="section" aria-label={`Día ${dia}`} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 3, mb: 2 }}>
      <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, flexWrap: "wrap", mb: 2 }}>
        <Typography variant="h6" component="h2" sx={{ fontWeight: "bold", color: "success.main" }}>Día {dia}</Typography>
        {paradas.length > 0 && (
          <Typography variant="body2" color="text.secondary">
            {textoParadas(paradas.length)} · {textoTiempo(resumen)}
          </Typography>
        )}
      </Box>

      {resumen.cargado && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Este día puede quedar muy cargado. {editable && consejo} Ten en cuenta también los traslados.
        </Alert>
      )}

      {paradas.length === 0 && (
        <>
          <Typography color="text.secondary">
            Este día está vacío. Cambia el día de un sitio o agrega otro desde el mapa.
          </Typography>
          {editable && totalDias > 1 && (
            <Button color="success" startIcon={<DeleteOutline />} onClick={() => quitarDia(dia)} sx={{ mt: 1 }}>
              Quitar día {dia}
            </Button>
          )}
        </>
      )}

      {paradas.map((parada, i) => (
        <Fragment key={parada.sitioId}>
          {i > 0 && <Trayecto desde={paradas[i - 1]} hasta={parada} />}
          <Parada parada={parada}>
            {editable && (
              <Controles parada={parada} posicion={i} ultima={i === paradas.length - 1} totalDias={totalDias} />
            )}
          </Parada>
        </Fragment>
      ))}

      {rutas.map((url, i) => (
        <Button
          key={url}
          component="a"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          fullWidth
          variant="outlined"
          color="success"
          startIcon={<Directions />}
          sx={{ mt: 2 }}
        >
          Ruta del día {dia} en Google Maps{rutas.length > 1 ? ` (parte ${i + 1} de ${rutas.length})` : ""}
        </Button>
      ))}
    </Paper>
  );
};

export default DiaMiPlan;
