import { useMemo } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Alert, Box, Button, Grid, Paper, Typography } from "@mui/material";
import { Add, DeleteSweep, List, Luggage, Map } from "@mui/icons-material";
import MapaPlan from "../components/planes/MapaPlan";
import { Seccion } from "../components/planes/Itinerario";
import DiaMiPlan from "../components/miplan/DiaMiPlan";
import DatosViaje from "../components/miplan/DatosViaje";
import CompartirPlan from "../components/miplan/CompartirPlan";
import { useMiPlan } from "../hooks/useMiPlan";
import { contarSitios, decodificarPlan, formatearFecha, MAX_DIAS, paradasDeMiPlan } from "../utils/miPlan";

const Titulo = ({ children }) => (
  <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", color: "success.main" }}>{children}</Typography>
);

const Dias = ({ plan, paradas, editable }) => plan.dias.map((_, i) => (
  <DiaMiPlan
    key={i}
    dia={i + 1}
    paradas={paradas.filter((p) => p.dia === i + 1)}
    totalDias={plan.dias.length}
    editable={editable}
  />
));

const Recorrido = ({ paradas }) => (
  <Seccion titulo="Mapa del recorrido">
    <Box sx={{ height: { xs: 280, sm: 360 } }}>
      <MapaPlan paradas={paradas} />
    </Box>
    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
      La línea punteada muestra el orden de las paradas, no la vía exacta.
    </Typography>
  </Seccion>
);

const PlanVacio = () => (
  <Paper sx={{ p: { xs: 3, sm: 5 }, textAlign: "center", borderRadius: 3, mt: 3 }}>
    <Luggage sx={{ fontSize: 56, color: "success.main" }} />
    <Typography variant="h6" component="h2" sx={{ mb: 1 }}>Todavía no has agregado sitios</Typography>
    <Typography sx={{ mb: 3 }}>
      Toca un sitio en el mapa o en la lista y pulsa «Agregar a mi plan». Aquí los repartes por día y compartes el
      recorrido.
    </Typography>
    <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}>
      <Button component={Link} to="/" variant="contained" color="success" startIcon={<Map />}>Buscar en el mapa</Button>
      <Button component={Link} to="/?vista=lista" variant="outlined" color="success" startIcon={<List />}>Ver la lista</Button>
    </Box>
  </Paper>
);

/** Plan recibido por enlace. No toca el plan propio hasta que la persona lo pide. */
const PlanCompartido = ({ plan, omitidos }) => {
  const { total, reemplazar } = useMiPlan();
  const navigate = useNavigate();
  const paradas = useMemo(() => paradasDeMiPlan(plan), [plan]);
  const datos = [
    plan.fecha && `Fecha aproximada: ${formatearFecha(plan.fecha)}`,
    plan.personas && `${plan.personas} ${plan.personas === 1 ? "persona" : "personas"}`,
  ].filter(Boolean).join(" · ");

  if (paradas.length === 0) {
    return (
      <>
        <Alert severity="warning" sx={{ mt: 2 }}>Este enlace no trae sitios disponibles en Veredeando.</Alert>
        <Button component={Link} to="/mi-plan" color="success" sx={{ mt: 2 }}>Ir a mi plan</Button>
      </>
    );
  }

  const usar = () => {
    reemplazar(plan);
    navigate("/mi-plan", { replace: true });
  };

  return (
    <>
      {datos && <Typography sx={{ mt: 1 }}>{datos}</Typography>}
      <Alert severity="info" sx={{ my: 2 }}>
        Te compartieron este plan. {total > 0
          ? "Si lo usas, reemplaza el plan que ya tienes guardado en este navegador."
          : "Guárdalo como tuyo para cambiarlo."}
      </Alert>
      {omitidos > 0 && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          {omitidos === 1 ? "Un sitio de este plan ya no está disponible." : `${omitidos} sitios de este plan ya no están disponibles.`}
        </Alert>
      )}
      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap", mb: 3 }}>
        <Button variant="contained" color="success" onClick={usar}>
          {total > 0 ? "Reemplazar mi plan por este" : "Usar este plan"}
        </Button>
        {total > 0 && <Button component={Link} to="/mi-plan" color="success">Ver mi plan</Button>}
      </Box>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}><Dias plan={plan} paradas={paradas} /></Grid>
        <Grid size={{ xs: 12, md: 5 }}><Recorrido paradas={paradas} /></Grid>
      </Grid>
    </>
  );
};

const PlanPropio = () => {
  const { plan, guardado, agregarDia, vaciar } = useMiPlan();
  const paradas = useMemo(() => paradasDeMiPlan(plan), [plan]);

  if (contarSitios(plan) === 0) return <PlanVacio />;

  return (
    <>
      {guardado ? (
        <Typography sx={{ mt: 1, mb: 2 }}>Se guarda automáticamente en este navegador, sin crear una cuenta.</Typography>
      ) : (
        <Alert severity="warning" sx={{ my: 2 }}>
          Tu navegador no permite guardar el plan. Copia el enlace para no perderlo.
        </Alert>
      )}
      {paradas.some((p) => p.sitio.demo) && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Los sitios marcados como “Ejemplo” están sin verificar. Confirma la información antes de viajar.
        </Alert>
      )}
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Dias plan={plan} paradas={paradas} editable />
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
            {plan.dias.length < MAX_DIAS && (
              <Button variant="contained" color="success" startIcon={<Add />} onClick={agregarDia}>Agregar día</Button>
            )}
            <Button component={Link} to="/" variant="outlined" color="success" startIcon={<Map />}>Agregar más sitios</Button>
            <Button color="error" startIcon={<DeleteSweep />} onClick={vaciar}>Vaciar plan</Button>
          </Box>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Recorrido paradas={paradas} />
          <Seccion titulo="Tu viaje"><DatosViaje /></Seccion>
          <Seccion titulo="Compartir"><CompartirPlan plan={plan} /></Seccion>
        </Grid>
      </Grid>
    </>
  );
};

const MiPlanPage = () => {
  const [searchParams] = useSearchParams();
  const compartido = useMemo(() => decodificarPlan(searchParams), [searchParams]);

  return (
    <div className="pagina">
      <title>{`${compartido ? "Plan compartido" : "Mi plan"} | Veredeando`}</title>
      <Titulo>{compartido ? "Plan compartido" : "Mi plan"}</Titulo>
      {compartido ? <PlanCompartido {...compartido} /> : <PlanPropio />}
    </div>
  );
};

export default MiPlanPage;
