import { Link, useLocation } from "react-router";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import { Luggage, Map } from "@mui/icons-material";
import ContadorMiPlan from "./ContadorMiPlan";

const RUTAS = ["/", "/mi-plan"];

/** Botones fijos abajo en celular y tablet, donde el menú superior queda plegado. */
const NavInferior = () => {
  const { pathname } = useLocation();
  return (
    <Paper
      component="nav"
      aria-label="Accesos rápidos"
      elevation={8}
      square
      sx={{
        display: { xs: "block", md: "none" }, position: "fixed", bottom: 0, left: 0, right: 0, zIndex: "appBar",
        pb: "env(safe-area-inset-bottom)",
      }}
    >
      <BottomNavigation
        showLabels
        value={RUTAS.includes(pathname) ? pathname : false}
        sx={{ "& .Mui-selected": { fontWeight: 700 } }}
      >
        <BottomNavigationAction component={Link} to="/" value="/" label="Mapa" icon={<Map />} />
        <BottomNavigationAction
          component={Link} to="/mi-plan" value="/mi-plan" label="Mi plan"
          icon={<ContadorMiPlan><Luggage /></ContadorMiPlan>}
        />
      </BottomNavigation>
    </Paper>
  );
};

export default NavInferior;
