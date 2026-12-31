import { Link } from "react-router";
import { Button } from "@mui/material";
import { Add, Check } from "@mui/icons-material";
import { useMiPlan } from "../../hooks/useMiPlan";
import { diaDeSitio } from "../../utils/miPlan";

const base = { textTransform: "none", fontWeight: 700, minHeight: 44 };

/**
 * Agrega el sitio a «Mi plan». Si ya está, lleva al plan: quitarlo se hace allí
 * (o con "Deshacer"), para no perderlo con un toque repetido.
 */
const BotonMiPlan = ({ sitio, sx, ...props }) => {
  const { plan, agregar } = useMiPlan();

  if (diaDeSitio(plan, sitio.id)) {
    return (
      <Button
        component={Link}
        to="/mi-plan"
        variant="contained"
        startIcon={<Check />}
        // "&&" le gana al color de los enlaces dentro del mapa de Leaflet.
        sx={{ ...base, "&&": { bgcolor: "#fff", color: "success.main", border: "2px solid" }, ...sx }}
        {...props}
      >
        Ver en mi plan
      </Button>
    );
  }

  return (
    <Button
      variant="contained"
      startIcon={<Add />}
      onClick={() => agregar(sitio.id)}
      sx={{ ...base, bgcolor: "var(--sol)", color: "var(--esmeralda-profundo)", "&:hover": { bgcolor: "#ffb400" }, ...sx }}
      {...props}
    >
      Agregar a mi plan
    </Button>
  );
};

export default BotonMiPlan;
