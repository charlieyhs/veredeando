import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

const FUNCIONES = [
  {
    titulo: "Explorar mapa",
    texto: "Encuentra sitios turísticos del occidente de Boyacá en un mapa interactivo y filtra por lo que te interesa.",
  },
  {
    titulo: "Fichas por municipio",
    texto: "Elige un municipio y mira sus sitios, planes y distancias.",
  },
  {
    titulo: "Ficha de cada sitio",
    texto: "Consulta la descripción, qué hay cerca y cómo llegar desde donde estás.",
  },
  {
    titulo: "Planes turísticos",
    texto: "Revisa recorridos armados con varios sitios para aprovechar mejor tu visita.",
  },
  {
    titulo: "Mi plan",
    texto: "Agrega los sitios que te gusten, repártelos por día y comparte el recorrido por WhatsApp. No necesitas cuenta.",
  },
];

/** Diálogo que explica para qué sirve la página. Se abre desde el menú superior. */
const AcercaDe = ({ abierto, onCerrar }) => (
  <Dialog open={abierto} onClose={onCerrar} maxWidth="sm" fullWidth>
    <DialogTitle sx={{ fontWeight: 700 }}>
      ¿Para qué sirve Veredeando?
    </DialogTitle>
    <DialogContent>
      <p className="acerca-de-intro">
        Es una guía para descubrir los paisajes y rincones turísticos del
        occidente de Boyacá, Colombia, y planear tu visita.
      </p>
      <ul className="acerca-de-lista">
        {FUNCIONES.map(({ titulo, texto }) => (
          <li key={titulo}>
            <strong>{titulo}:</strong> {texto}
          </li>
        ))}
      </ul>
    </DialogContent>
    <DialogActions sx={{ px: 3, pb: 2 }}>
      <Button variant="contained" onClick={onCerrar}>
        Entendido
      </Button>
    </DialogActions>
  </Dialog>
);

export default AcercaDe;
