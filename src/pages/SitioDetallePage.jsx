import { Link, useParams } from "react-router";
import { Box, Breadcrumbs, Button, Chip, Grid, Paper, Typography } from "@mui/material";
import { ArrowBack } from "@mui/icons-material";
import InfoSitio from "../components/maps/dialogs/InfoSitio";
import ComoLlegar from "../components/maps/dialogs/ComoLlegar";
import BotonMiPlan from "../components/miplan/BotonMiPlan";
import TarjetaPlan from "../components/planes/TarjetaPlan";
import TarjetaLugar from "../components/lugares/TarjetaLugar";
import NoEncontradoPage from "./NoEncontradoPage";
import { planesConSitio } from "../utils/planes";
import { lugaresCercanos, obtenerLugar, obtenerMunicipio } from "../utils/lugares";
import { colorSitio, textoExperiencias } from "../utils/experiencias";

const MAX_CERCANOS = 6;

const SitioDetallePage = () => {
  const { id } = useParams();
  const sitio = obtenerLugar(id);

  if (!sitio) return <NoEncontradoPage mensaje="Este sitio no existe." />;

  const color = colorSitio(sitio);
  const municipio = obtenerMunicipio(sitio.municipio);
  const planes = planesConSitio(sitio.id);
  const cercanos = lugaresCercanos(sitio).slice(0, MAX_CERCANOS);

  return (
    <div className="pagina">
      <title>{`${sitio.nombre} | Veredeando`}</title>

      <Box sx={{ display: "flex", alignItems: "center", gap: 2, flexWrap: "wrap", mb: 2 }}>
        <Button component={Link} to="/" startIcon={<ArrowBack />} color="success">
          Volver al mapa
        </Button>
        {municipio && (
          <Breadcrumbs aria-label="Ubicación">
            <Link to="/municipios">Municipios</Link>
            <Link to={`/municipios/${municipio.slug}`}>{municipio.nombre}</Link>
            <Typography color="text.primary">{sitio.nombre}</Typography>
          </Breadcrumbs>
        )}
      </Box>

      {/* Mismo estilo oscuro que la ficha del diálogo, para reutilizar InfoSitio y ComoLlegar */}
      <Paper
        sx={{
          p: { xs: 2, sm: 4 }, borderRadius: 3, color: "#fff",
          background: "linear-gradient(145deg, #003d2e 0%, #006b5a 100%)",
          border: `1px solid ${color}40`,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ color, fontWeight: "bold" }}>{sitio.nombre}</Typography>
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1, mb: 3 }}>
          <Chip label={textoExperiencias(sitio)} size="small" sx={{ bgcolor: color, color: "#fff" }} />
          {sitio.demo && <Chip label="Ejemplo" size="small" color="warning" />}
        </Box>
        <BotonMiPlan sitio={sitio} size="large" sx={{ mb: 3, width: { xs: "100%", sm: "auto" } }} />
        <InfoSitio sitio={sitio} />
        <Box sx={{ mt: 3 }}>
          <ComoLlegar sitio={sitio} />
        </Box>
      </Paper>

      <Typography variant="h5" component="h2" sx={{ fontWeight: "bold", color: "success.main", mt: 4, mb: 1 }}>
        Cerca de aquí
      </Typography>
      {cercanos.length === 0 ? (
        <Typography>No hay otros sitios registrados en los alrededores.</Typography>
      ) : (
        <>
          <Grid container spacing={2}>
            {cercanos.map((lugar) => (
              <Grid key={lugar.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <TarjetaLugar lugar={lugar} />
              </Grid>
            ))}
          </Grid>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 1 }}>
            Distancias en línea recta.
          </Typography>
        </>
      )}

      <Typography variant="h5" component="h2" sx={{ fontWeight: "bold", color: "success.main", mt: 4, mb: 2 }}>
        Planes que pasan por aquí
      </Typography>
      {planes.length === 0 ? (
        <Typography>Todavía no hay planes publicados que incluyan este sitio.</Typography>
      ) : (
        <Grid container spacing={3}>
          {planes.map((plan) => (
            <Grid key={plan.id} size={{ xs: 12, sm: 6, md: 4 }}>
              <TarjetaPlan plan={plan} />
            </Grid>
          ))}
        </Grid>
      )}
    </div>
  );
};

export default SitioDetallePage;
