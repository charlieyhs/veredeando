import styles from "./InfoSito.module.css"
import { CameraAlt, Hiking, MonetizationOn, PushPin, Timeline, WatchLater } from "@mui/icons-material";
import { Alert, Box, CardMedia, Chip, Grid, Paper, Typography } from "@mui/material";
import { colorSitio } from "../../../utils/experiencias";

const panel = {
    p: 3,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 2,
    height: "100%",
};

const filaInfo = { mb: 1, color: '#fff', display: 'flex', alignItems: 'center', gap: '5px' };

/**
 * Contenido de la ficha de un sitio. Cada bloque se muestra solo si el sitio
 * tiene esos datos. Los sitios sin verificar (`demo`) llevan un aviso.
 */
const InfoSitio = ({sitio}) => {
    const color = colorSitio(sitio);
    const titulo = (Icono, texto) => (
        <Typography variant="h6" sx={{ color, mb: 2, display: "flex", alignItems: "center" }}>
            <Icono sx={{ mr: 1 }} />
            {texto}
        </Typography>
    );

    const actividades = sitio.actividades ?? [];
    const tieneGaleria = sitio.galeria?.length > 0;

    return (
        <Grid container spacing={3}>
            {sitio.demo && (
                <Grid size={{ xs: 12 }}>
                    <Alert severity="warning">
                        Sitio de ejemplo: esta información está sin verificar. Confírmala antes de viajar.
                    </Alert>
                </Grid>
            )}
            <Grid container spacing={2} size={{ xs: 12 }}>
                {sitio.imagen && (
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <CardMedia
                            component="img"
                            image={sitio.imagen}
                            alt={sitio.nombre}
                            sx={{ height: 300, borderRadius: 2, mb: 2, border: `1px solid ${color}40` }}
                        />
                    </Grid>
                )}
                <Grid size={{ xs: 12, sm: sitio.imagen ? 6 : 12 }}>
                    <Typography variant="h6" sx={{ color, mb: 1 }}>
                        Descripción
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.7, mb: 3 }}>
                        {sitio.descripcion}
                    </Typography>
                </Grid>
            </Grid>

            {sitio.historia && (
                <Grid size={{ xs: 12 }}>
                    <Typography variant="h6" sx={{ color, mb: 1 }}>
                        Historia
                    </Typography>
                    <Typography variant="body1" sx={{ lineHeight: 1.7, whiteSpace: "pre-line" }}>
                        {sitio.historia}
                    </Typography>
                </Grid>
            )}

            {actividades.length > 0 && (
                <Grid size={{ xs: 12, md: tieneGaleria ? 6 : 12 }}>
                    <Paper sx={panel}>
                        {titulo(Hiking, "Qué se puede hacer")}
                        {actividades.map((item) => (
                            <Chip
                                key={item.id}
                                label={item.nombre}
                                size="small"
                                className={styles.chip_actividad}
                                sx={{ backgroundColor: `${color}20` }}
                            />
                        ))}
                    </Paper>
                </Grid>
            )}

            {tieneGaleria && (
                <Grid size={{ xs: 12, md: actividades.length > 0 ? 6 : 12 }}>
                    <Paper sx={panel}>
                        {titulo(CameraAlt, "Galería")}
                        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                            {sitio.galeria.map((img, i) => (
                                <Box
                                    key={img.id}
                                    component="img"
                                    src={img.url}
                                    alt={`foto-${i}`}
                                    sx={{ width: 80, height: 80, borderRadius: 1, objectFit: "cover", border: `1px solid ${color}40` }}
                                />
                            ))}
                        </Box>
                    </Paper>
                </Grid>
            )}

            <Grid size={{ xs: 12 }}>
                <Paper sx={{ ...panel, mt: 2 }}>
                    {titulo(Timeline, "Información relevante")}
                    <Typography variant="body2" sx={filaInfo}>
                        <PushPin sx={{color: '#f43d72'}}/> Ubicación: {sitio.ubicacion}
                    </Typography>
                    {sitio.horario && (
                        <Typography variant="body2" sx={filaInfo}>
                            <WatchLater /> Horario: {sitio.horario}
                        </Typography>
                    )}
                    {sitio.precio && (
                        <Typography variant="body2" sx={{ ...filaInfo, mb: 0 }}>
                            <MonetizationOn sx={{color: '#eb974a'}} /> Entrada: {sitio.precio}
                        </Typography>
                    )}
                </Paper>
            </Grid>

        </Grid>
    );
};


export default InfoSitio;
