import { Button, Snackbar } from "@mui/material";
import { useMiPlan } from "../../hooks/useMiPlan";

/** Confirma el último cambio del plan y permite deshacerlo. */
const AvisoMiPlan = () => {
  const { aviso, deshacer, cerrarAviso } = useMiPlan();
  return (
    <Snackbar
      key={aviso?.id}
      open={Boolean(aviso)}
      message={aviso?.texto}
      autoHideDuration={6000}
      onClose={(_, motivo) => motivo !== "clickaway" && cerrarAviso()}
      action={<Button size="small" onClick={deshacer} sx={{ color: "var(--sol)" }}>Deshacer</Button>}
      // En celular queda encima de los botones fijos.
      sx={{ bottom: { xs: "calc(var(--nav-inferior) + 12px)", md: 24 } }}
    />
  );
};

export default AvisoMiPlan;
