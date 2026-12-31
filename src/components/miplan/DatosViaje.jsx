import { Box, TextField } from "@mui/material";
import { useMiPlan } from "../../hooks/useMiPlan";
import { MAX_PERSONAS } from "../../utils/miPlan";

const hoy = () => {
  const d = new Date();
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
};

const DatosViaje = () => {
  const { plan, cambiarDatos } = useMiPlan();

  const cambiarPersonas = (texto) => {
    const n = parseInt(texto, 10);
    cambiarDatos({ personas: n >= 1 ? Math.min(n, MAX_PERSONAS) : null });
  };

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 2 }}>
      <TextField
        type="date"
        label="Fecha aproximada"
        color="success"
        value={plan.fecha}
        onChange={(e) => cambiarDatos({ fecha: e.target.value })}
        slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: hoy() } }}
      />
      <TextField
        type="number"
        label="Personas"
        color="success"
        value={plan.personas ?? ""}
        onChange={(e) => cambiarPersonas(e.target.value)}
        slotProps={{ inputLabel: { shrink: true }, htmlInput: { min: 1, max: MAX_PERSONAS, inputMode: "numeric" } }}
      />
    </Box>
  );
};

export default DatosViaje;
