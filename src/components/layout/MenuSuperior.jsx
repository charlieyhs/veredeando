import { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import { Close, HelpOutline, Landscape, Menu } from "@mui/icons-material";
import AcercaDe from "./AcercaDe";
import ContadorMiPlan from "./ContadorMiPlan";
import { SECCIONES } from "./secciones";

const estiloBoton = {
  color: "inherit",
  textTransform: "none",
  fontWeight: 600,
  borderRadius: 999,
  px: 2,
  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.15)" },
  "&.active": { bgcolor: "var(--sol)", color: "var(--esmeralda-profundo)" },
  "&:focus-visible": { outline: "2px solid var(--blanco)", outlineOffset: 2 },
};

const IconoSeccion = ({ seccion: { icono: Icono, contador } }) =>
  contador ? <ContadorMiPlan><Icono /></ContadorMiPlan> : <Icono />;

const Marca = ({ onClick }) => (
  <Box
    component={Link}
    to="/"
    onClick={onClick}
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1,
      color: "inherit",
      textDecoration: "none",
      minWidth: 0,
    }}
  >
    <Landscape aria-hidden="true" />
    <Box sx={{ minWidth: 0 }}>
      <Typography component="span" sx={{ display: "block", fontWeight: 700, fontSize: "1.2rem", lineHeight: 1.2 }}>
        Veredeando
      </Typography>
      <Typography
        component="span"
        sx={{ display: { xs: "none", md: "block" }, fontSize: "0.75rem", opacity: 0.85, lineHeight: 1.2 }}
      >
        Descubre los rincones del occidente de Boyacá
      </Typography>
    </Box>
  </Box>
);

const MenuSuperior = () => {
  const [abierto, setAbierto] = useState(false);
  const conScroll = useScrollTrigger({ disableHysteresis: true, threshold: 0 });

  const [acercaDe, setAcercaDe] = useState(false);

  const cerrar = () => setAbierto(false);
  const abrirAcercaDe = () => {
    cerrar();
    setAcercaDe(true);
  };

  return (
    <>
      <a href="#contenido" className="saltar-contenido">Saltar al contenido</a>

      <AppBar
        position="sticky"
        elevation={conScroll ? 4 : 0}
        sx={{
          background: "linear-gradient(120deg, var(--esmeralda-profundo) 0%, var(--esmeralda-oscuro) 55%, var(--esmeralda) 100%)",
          color: "var(--blanco)",
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 48, md: 64 }, gap: 2, width: "100%", maxWidth: 1200, mx: "auto", px: { xs: 2, sm: 3 } }}>
          <Marca />

          <Box
            component="nav"
            aria-label="Secciones"
            sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, ml: "auto" }}
          >
            {SECCIONES.map((seccion) => (
              <Button
                key={seccion.to}
                component={NavLink}
                to={seccion.to}
                end={seccion.end}
                startIcon={<IconoSeccion seccion={seccion} />}
                sx={estiloBoton}
              >
                {seccion.label}
              </Button>
            ))}
            <Button startIcon={<HelpOutline />} aria-haspopup="dialog" onClick={abrirAcercaDe} sx={estiloBoton}>
              ¿Qué es esto?
            </Button>
          </Box>

          <IconButton
            color="inherit"
            edge="end"
            aria-label="Abrir menú"
            aria-controls="menu-movil"
            aria-expanded={abierto}
            onClick={() => setAbierto(true)}
            sx={{ display: { xs: "inline-flex", md: "none" }, ml: "auto" }}
          >
            <Menu />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        id="menu-movil"
        anchor="right"
        open={abierto}
        onClose={cerrar}
        slotProps={{ paper: { sx: { width: 280 } } }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 2,
            bgcolor: "success.main",
            color: "#fff",
          }}
        >
          <Marca onClick={cerrar} />
          <IconButton color="inherit" aria-label="Cerrar menú" onClick={cerrar}>
            <Close />
          </IconButton>
        </Box>
        <nav aria-label="Secciones">
          <List>
            {SECCIONES.map((seccion) => (
              <ListItemButton
                key={seccion.to}
                component={NavLink}
                to={seccion.to}
                end={seccion.end}
                onClick={cerrar}
                sx={{
                  "&.active": { bgcolor: "rgba(0, 105, 79, 0.1)", color: "success.main" },
                  "&.active .MuiListItemIcon-root": { color: "success.main" },
                }}
              >
                <ListItemIcon><IconoSeccion seccion={seccion} /></ListItemIcon>
                <ListItemText primary={seccion.label} slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
              </ListItemButton>
            ))}
            <ListItemButton aria-haspopup="dialog" onClick={abrirAcercaDe}>
              <ListItemIcon><HelpOutline /></ListItemIcon>
              <ListItemText primary="¿Qué es esto?" slotProps={{ primary: { sx: { fontWeight: 600 } } }} />
            </ListItemButton>
          </List>
        </nav>
      </Drawer>

      <AcercaDe abierto={acercaDe} onCerrar={() => setAcercaDe(false)} />
    </>
  );
};

export default MenuSuperior;
