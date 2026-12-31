import { Badge } from "@mui/material";
import { useMiPlan } from "../../hooks/useMiPlan";
import { textoSitios } from "../../utils/lugares";

/** Número de sitios de «Mi plan» sobre su ícono. */
const ContadorMiPlan = ({ children }) => {
  const { total } = useMiPlan();
  return (
    <Badge
      badgeContent={total}
      color="secondary"
      slotProps={{ badge: { "aria-label": textoSitios(total) } }}
      sx={{ "& .MuiBadge-badge": { color: "var(--esmeralda-profundo)", fontWeight: 800 } }}
    >
      {children}
    </Badge>
  );
};

export default ContadorMiPlan;
