import { Link } from "react-router";
import { Landscape, Tour } from "@mui/icons-material";
import { lugaresDeMunicipio, textoSitios } from "../../utils/lugares";
import { planesEnMunicipio, textoPlanes } from "../../utils/planes";
import styles from "./mapa.module.css";

/** Resumen de un municipio en el mapa, con acceso a su ficha. */
const PopupMunicipio = ({ municipio }) => {
  const sitios = lugaresDeMunicipio(municipio.slug).length;
  const planes = planesEnMunicipio(municipio.slug).length;

  return (
    <div style={{ padding: 14, minWidth: 230 }}>
      <small style={{ color: "#00694f", fontWeight: 700 }}>{municipio.destacado}</small>
      <h3 className={styles.popupTitle} style={{ margin: "2px 0 6px" }}>{municipio.nombre}</h3>
      <p style={{ margin: "0 0 10px", fontSize: 13 }}>{municipio.resumen}</p>
      <ul style={{ listStyle: "none", padding: 0, margin: "0 0 12px", display: "grid", gap: 4 }}>
        <li style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
          <Landscape sx={{ fontSize: 16, color: "#00694f" }} />
          {textoSitios(sitios)}
        </li>
        <li style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13 }}>
          <Tour sx={{ fontSize: 16, color: "#00694f" }} />
          {textoPlanes(planes)}
        </li>
      </ul>
      <Link to={`/municipios/${municipio.slug}`} className={styles.popup_button} style={{ display: "block", textAlign: "center", textDecoration: "none" }}>
        Ver ficha del municipio →
      </Link>
    </div>
  );
};

export default PopupMunicipio;
