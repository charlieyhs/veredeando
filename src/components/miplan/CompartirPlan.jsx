import { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { Check, ContentCopy, WhatsApp } from "@mui/icons-material";
import { codificarPlan, mensajePlan } from "../../utils/miPlan";

const CompartirPlan = ({ plan }) => {
  // Guarda la URL copiada: si el plan cambia, el botón vuelve a decir "Copiar enlace".
  const [copiada, setCopiada] = useState(null);
  const [copiaManual, setCopiaManual] = useState(false);
  const url = `${window.location.origin}${import.meta.env.BASE_URL}mi-plan?${codificarPlan(plan)}`;

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiada(url);
    } catch {
      setCopiaManual(true);
    }
  };

  return (
    <Box sx={{ display: "grid", gap: 1.5 }}>
      <Typography variant="body2" color="text.secondary">
        Quien abra el enlace verá los sitios, los días, la fecha y el número de personas.
      </Typography>
      <Button
        component="a"
        href={`https://wa.me/?text=${encodeURIComponent(mensajePlan(plan, url))}`}
        target="_blank"
        rel="noopener noreferrer"
        size="large"
        variant="contained"
        color="success"
        startIcon={<WhatsApp />}
      >
        Compartir por WhatsApp
      </Button>
      <Button variant="outlined" color="success" startIcon={copiada === url ? <Check /> : <ContentCopy />} onClick={copiar}>
        {copiada === url ? "Enlace copiado" : "Copiar enlace"}
      </Button>
      {copiaManual && (
        <TextField
          size="small"
          label="Copia este enlace"
          value={url}
          onFocus={(e) => e.target.select()}
          slotProps={{ htmlInput: { readOnly: true } }}
        />
      )}
    </Box>
  );
};

export default CompartirPlan;
